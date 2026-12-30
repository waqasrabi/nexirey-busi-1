
import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORT = 3001
const HOST = '127.0.0.1'

const dataFile = path.join(
  __dirname,
  'src',
  'data',
  'shopData.json'
)

const adminFolder = path.join(__dirname, 'admin')

const imagesFolder = path.join(
  __dirname,
  'public',
  'images'
)

const MAX_IMAGE_SIZE = 5 * 1024 * 1024

const allowedImageTypes = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif'
}


// SEND JSON RESPONSE

const sendJSON = (res, statusCode, data) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store'
  })

  res.end(JSON.stringify(data))
}


// VALIDATE CATALOGUE

const validateShopData = (data) => {
  if (
    !data ||
    !Array.isArray(data.categories) ||
    !Array.isArray(data.products)
  ) {
    return 'Invalid catalogue structure.'
  }

  const categoryIds = new Set()
  const categoryNames = new Set()

  for (const category of data.categories) {
    if (
      !category.id ||
      !category.name?.trim() ||
      !category.description?.trim() ||
      !category.image?.trim()
    ) {
      return 'Every category needs an ID, name, description and image.'
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(category.id)) {
      return 'Category IDs must contain lowercase letters, numbers and hyphens only.'
    }

    const name = category.name.trim().toLowerCase()

    if (categoryIds.has(category.id)) {
      return `Duplicate category ID: ${category.id}`
    }

    if (categoryNames.has(name)) {
      return `A category named "${category.name}" already exists.`
    }

    categoryIds.add(category.id)
    categoryNames.add(name)
  }

  const productIds = new Set()

  for (const product of data.products) {
    if (
      product.id === undefined ||
      !product.name?.trim() ||
      !product.category ||
      !product.price?.trim() ||
      !product.image?.trim()
    ) {
      return 'Every product needs an ID, name, category, price and image.'
    }

    if (!categoryIds.has(product.category)) {
      return `Product "${product.name}" refers to a category that does not exist.`
    }

    const id = String(product.id)

    if (productIds.has(id)) {
      return `Duplicate product ID: ${id}`
    }

    productIds.add(id)
  }

  return null
}


// READ REQUEST BODY

const readRequestBody = (req, maxBytes = 7 * 1024 * 1024) => {
  return new Promise((resolve, reject) => {
    const chunks = []
    let totalBytes = 0

    req.on('data', chunk => {
      totalBytes += chunk.length

      if (totalBytes > maxBytes) {
        reject(new Error('Request is too large.'))
        req.destroy()
        return
      }

      chunks.push(chunk)
    })

    req.on('end', () => {
      try {
        const body = Buffer.concat(chunks).toString('utf8')
        resolve(JSON.parse(body))
      } catch {
        reject(new Error('Invalid JSON data.'))
      }
    })

    req.on('error', reject)
  })
}


// SAVE AN IMAGE

const saveImage = async (imageData) => {
  const { mimeType, data } = imageData

  const extension = allowedImageTypes[mimeType]

  if (!extension) {
    throw new Error(
      'Unsupported image format. Use JPG, PNG, WEBP or GIF.'
    )
  }

  if (
    typeof data !== 'string' ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(data) ||
    data.length % 4 !== 0
  ) {
    throw new Error('Invalid image data.')
  }

  const imageBuffer = Buffer.from(data, 'base64')

  if (imageBuffer.length === 0) {
    throw new Error('The selected image is empty.')
  }

  if (imageBuffer.length > MAX_IMAGE_SIZE) {
    throw new Error('Image size must not exceed 5 MB.')
  }

  // Check the actual file signature rather than trusting
  // the file extension or browser MIME type alone.

  const signatures = {
    jpg: buffer =>
      buffer.length >= 3 &&
      buffer[0] === 0xFF &&
      buffer[1] === 0xD8 &&
      buffer[2] === 0xFF,

    png: buffer =>
      buffer.length >= 8 &&
      buffer.subarray(0, 8).equals(
        Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
      ),

    webp: buffer =>
      buffer.length >= 12 &&
      buffer.toString('ascii', 0, 4) === 'RIFF' &&
      buffer.toString('ascii', 8, 12) === 'WEBP',

    gif: buffer =>
      buffer.length >= 6 &&
      ['GIF87a', 'GIF89a'].includes(
        buffer.toString('ascii', 0, 6)
      )
  }

  if (!signatures[extension](imageBuffer)) {
    throw new Error('The selected file does not match its image format.')
  }

  await fs.mkdir(imagesFolder, { recursive: true })

  const fileName =
    `image-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${extension}`

  const filePath = path.join(imagesFolder, fileName)

  await fs.writeFile(filePath, imageBuffer, {
    flag: 'wx'
  })

  console.log('Image uploaded:', fileName)

  return `/images/${fileName}`
}


// HTTP SERVER

const server = http.createServer(async (req, res) => {
  try {

    // READ CATALOGUE

    if (req.method === 'GET' && req.url === '/api/shop-data') {
      const fileContents = await fs.readFile(dataFile, 'utf8')

      sendJSON(res, 200, JSON.parse(fileContents))
      return
    }


    // SAVE CATALOGUE

    if (req.method === 'PUT' && req.url === '/api/shop-data') {
      const updatedData = await readRequestBody(req)
      const validationError = validateShopData(updatedData)

      if (validationError) {
        sendJSON(res, 400, {
          success: false,
          message: validationError
        })
        return
      }

      const temporaryFile = `${dataFile}.tmp`

      await fs.writeFile(
        temporaryFile,
        JSON.stringify(updatedData, null, 2),
        'utf8'
      )

      await fs.rename(temporaryFile, dataFile)

      sendJSON(res, 200, {
        success: true,
        message: 'Catalogue saved successfully.'
      })

      console.log('Catalogue updated:', new Date().toLocaleString())
      return
    }


    // UPLOAD IMAGE

    if (req.method === 'POST' && req.url === '/api/upload-image') {
      const imageData = await readRequestBody(req)

      const imagePath = await saveImage(imageData)

      sendJSON(res, 200, {
        success: true,
        message: 'Image uploaded successfully.',
        imagePath
      })

      return
    }


    // ADMIN PAGE

    if (req.method === 'GET' && req.url === '/') {
      const html = await fs.readFile(
        path.join(adminFolder, 'index.html'),
        'utf8'
      )

      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store'
      })

      res.end(html)
      return
    }


    // ADMIN CSS

    if (req.method === 'GET' && req.url === '/admin.css') {
      const css = await fs.readFile(
        path.join(adminFolder, 'admin.css'),
        'utf8'
      )

      res.writeHead(200, {
        'Content-Type': 'text/css; charset=utf-8'
      })

      res.end(css)
      return
    }


    // NOT FOUND

    sendJSON(res, 404, {
      success: false,
      message: 'Page or resource not found.'
    })

  } catch (error) {
    console.error(error)

    if (!res.headersSent && !res.destroyed) {
      sendJSON(res, 500, {
        success: false,
        message: error.message || 'An unexpected server error occurred.'
      })
    }
  }
})


// START SERVER

server.listen(PORT, HOST, () => {
  console.log('')
  console.log('NEXIREY LOCAL MANAGEMENT SERVER')
  console.log('--------------------------------')
  console.log(`Management page: http://${HOST}:${PORT}`)
  console.log('Press Ctrl + C to stop the server.')
  console.log('')
})
