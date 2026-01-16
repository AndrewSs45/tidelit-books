#!/usr/bin/env node

/**
 * Script de validación de rutas para Expo Router
 * Verifica que la estructura de archivos y exportaciones sean correctas
 */

import fs from 'fs'
import path from 'path'

const appDir = path.join(__dirname, 'app')
const errors: string[] = []
const warnings: string[] = []
const validFiles: string[] = []

function validateFile(filePath: string, relativePath: string) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8')

    // Validar que el archivo no esté vacío
    if (content.trim().length === 0) {
      errors.push(`❌ Archivo vacío: ${relativePath}`)
      return false
    }

    // Validar que los archivos _layout.tsx y index.tsx tengan exportación por defecto
    if (relativePath.endsWith('_layout.tsx') || relativePath.endsWith('index.tsx')) {
      if (!content.includes('export default')) {
        errors.push(`❌ Falta export default en: ${relativePath}`)
        return false
      }

      // Validar que sea una función o componente válido
      if (
        !content.includes('export default function') &&
        !content.includes('export default class') &&
        !content.includes('export default () =>') &&
        !content.match(/export default .*React\.FC/)
      ) {
        warnings.push(`⚠️  Exportación no estándar en: ${relativePath}`)
      }
    }

    validFiles.push(`✅ ${relativePath}`)
    return true
  } catch (err) {
    errors.push(`❌ Error al leer ${relativePath}: ${err}`)
    return false
  }
}

function validateDirectory(dir: string, baseDir = appDir, relativePath = 'app') {
  const files = fs.readdirSync(dir)

  for (const file of files) {
    const filePath = path.join(dir, file)
    const stats = fs.statSync(filePath)
    const relPath = path.join(relativePath, file).replace(/\\/g, '/')

    if (stats.isDirectory()) {
      validateDirectory(filePath, baseDir, relPath)
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      validateFile(filePath, relPath)
    }
  }
}

console.log('🔍 Validando estructura de rutas Expo Router...\n')

// Validaciones requeridas
const requiredFiles = [
  'app/_layout.tsx',
  'app/index.tsx',
  'app/(tabs)/_layout.tsx',
  'app/(tabs)/books/_layout.tsx',
  'app/(tabs)/books/index.tsx',
  'app/(tabs)/books/[id].tsx',
  'app/(tabs)/favorites/_layout.tsx',
  'app/(tabs)/favorites/index.tsx',
]

console.log('📋 Verificando archivos requeridos:\n')
for (const file of requiredFiles) {
  const filePath = path.join(__dirname, file)
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`)
  } else {
    errors.push(`❌ Archivo faltante: ${file}`)
    console.log(`❌ ${file}`)
  }
}

console.log('\n🔎 Validando contenido de archivos:\n')
validateDirectory(appDir)

console.log('\n' + '='.repeat(60))
console.log('📊 REPORTE DE VALIDACIÓN')
console.log('='.repeat(60))

if (validFiles.length > 0) {
  console.log(`\n✅ Archivos válidos (${validFiles.length}):`)
  validFiles.forEach((file) => console.log('  ' + file))
}

if (warnings.length > 0) {
  console.log(`\n⚠️  Advertencias (${warnings.length}):`)
  warnings.forEach((warning) => console.log('  ' + warning))
}

if (errors.length > 0) {
  console.log(`\n❌ Errores críticos (${errors.length}):`)
  errors.forEach((error) => console.log('  ' + error))
  process.exit(1)
} else {
  console.log(
    '\n✨ ¡Validación completada! La estructura de rutas está correcta.'
  )
  console.log(
    '\n💡 Próximos pasos:\n  1. Ejecuta: npm start (o npx expo start -c)\n  2. Prueba la app en tu dispositivo o emulador'
  )
  process.exit(0)
}
