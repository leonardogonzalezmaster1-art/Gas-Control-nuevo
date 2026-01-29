# 🇳🇮 GasControl Nicaragua

## Aplicación Web para Gestión de Inventario de Tanques de Gas

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![PWA](https://img.shields.io/badge/PWA-Instalable-green.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)

---

## 📱 ¿Qué es GasControl?

**GasControl Nicaragua** es una aplicación web progresiva (PWA) diseñada específicamente para negocios de venta y distribución de tanques de gas en Nicaragua. Permite gestionar inventario, clientes, ventas y generar reportes completos.

### ✨ Características Principales

- 📦 **Gestión de Inventario** - Control completo de tanques por marca y peso
- 👥 **Gestión de Clientes** - Registro de clientes con historial de compras
- 💰 **Registro de Ventas** - Actualización automática de stock al vender
- 📊 **Reportes Detallados** - Ventas, inventario y ganancias
- 📥 **Exportación a Excel** - Descarga reportes en formato CSV
- 🔔 **Alertas de Stock** - Notificaciones de productos con bajo inventario
- 💾 **Almacenamiento Local** - Todos los datos se guardan en el dispositivo
- 🌐 **Funciona Offline** - No requiere conexión a internet después de instalarla
- 📱 **Instalable en Android** - Se instala como app nativa

---

## 🚀 Instalación

### Para Usuarios Finales (Android):

1. Abre la app en **Google Chrome** en tu Android
2. Aparecerá un banner azul que dice **"Instala GasControl en tu dispositivo"**
3. Presiona **"Instalar"**
4. ¡Listo! La app estará en tu pantalla de inicio

📖 **Guía detallada:** Ver [GUIA_INSTALACION_USUARIOS.md](GUIA_INSTALACION_USUARIOS.md)

### Para Desarrolladores:

```bash
# Clonar el repositorio
git clone [url-del-repo]

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build
```

---

## 📚 Documentación

- 📱 [Guía de Instalación para Usuarios](GUIA_INSTALACION_USUARIOS.md)
- 📦 [Cómo Crear un APK](COMO_CREAR_APK.md)
- 🔧 [Instrucciones de Instalación Técnicas](INSTRUCCIONES_INSTALACION.md)

---

## 🎯 Módulos de la Aplicación

### 1️⃣ Dashboard (Panel de Control)
- Ventas del día en C$
- Ganancias del día en C$
- Total de productos en stock
- Número de ventas realizadas
- Alertas de stock bajo
- Últimas 5 ventas registradas

### 2️⃣ Inventario
**Campos:**
- Marca del tanque (Ej: Tropigas, Repsol)
- Peso del tanque (libras o kilogramos)
- Cantidad en stock
- Precio de compra (C$)
- Precio de venta (C$)

**Funciones:**
- ➕ Agregar tanques
- ✏️ Editar productos existentes
- 🗑️ Eliminar productos
- 🔍 Buscar por marca
- ⚠️ Alertas automáticas de stock bajo (<5 unidades)

### 3️⃣ Clientes
**Campos:**
- Nombre completo
- Teléfono
- Dirección (opcional)

**Funciones:**
- ➕ Agregar clientes
- ✏️ Editar información de clientes
- 🗑️ Eliminar clientes
- 🔍 Buscar por nombre o teléfono
- 📊 Ver historial de compras por cliente
- 💰 Total de compras acumuladas

### 4️⃣ Ventas
**Proceso de venta:**
1. Seleccionar cliente
2. Seleccionar tanque de gas
3. Ingresar cantidad
4. Ver precio total automático
5. Confirmar venta

**Al confirmar:**
- ✅ Descuenta stock automáticamente
- ✅ Guarda la transacción
- ✅ Calcula ganancia automática
- ✅ Actualiza reportes en tiempo real

### 5️⃣ Reportes de Ventas
**Información mostrada:**
- Ventas por día
- Ventas por rango de fechas
- Total de ventas diarias en C$
- Ingresos acumulados
- Detalle de cada venta

**Exportación:**
- 📄 Exportar a PDF (próximamente)
- 📊 Exportar a Excel (CSV)

### 6️⃣ Reporte de Inventario
**Información mostrada:**
- Stock disponible por marca y peso
- Productos con bajo stock
- Valor total del inventario en C$
- Valor potencial de venta
- Ganancia potencial total
- Estadísticas del inventario

**Exportación:**
- 📄 Exportar a PDF (próximamente)
- 📊 Exportar a Excel (CSV)

### 7️⃣ Reporte de Ganancias
**Cálculo automático:**
```
Ganancia = (Precio de venta - Precio de compra) × cantidad vendida
```

**Información mostrada:**
- Ganancia del día en C$
- Ganancia total por período
- Ganancias por día (histórico)
- Ganancias por producto
- Margen de ganancia promedio
- Total de ventas vs costos

**Exportación:**
- 📄 Exportar a PDF (próximamente)
- 📊 Exportar a Excel (CSV)

---

## 💻 Tecnologías Utilizadas

- **React** - Framework de JavaScript
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos y diseño
- **Lucide React** - Iconos
- **PWA** - Progressive Web App
- **Service Worker** - Funcionamiento offline
- **LocalStorage** - Almacenamiento de datos

---

## 🔐 Seguridad y Privacidad

✅ **Datos 100% locales** - No se envían a ningún servidor  
✅ **Sin recopilación de información** - Tu información es privada  
✅ **Funciona offline** - No requiere conexión a internet  
✅ **No requiere registro** - Comienza a usar inmediatamente  
✅ **Sin publicidad** - Aplicación limpia y enfocada  

---

## 📊 Fórmulas y Cálculos

### Ganancia por Venta
```
Ganancia = (Precio Venta - Precio Compra) × Cantidad Vendida
```

### Margen de Ganancia
```
Margen % = (Ganancia / Total Ventas) × 100
```

### Valor del Inventario
```
Valor Total = Σ (Stock × Precio Compra) para cada producto
```

### Valor Potencial
```
Valor Potencial = Σ (Stock × Precio Venta) para cada producto
```

---

## 🌟 Ventajas de la PWA vs APK

| Característica | PWA Instalable | APK Tradicional |
|----------------|----------------|-----------------|
| Instalación | Desde Chrome | Desde archivo .apk |
| Tamaño | 1-2 MB | 5-20 MB |
| Actualizaciones | Automáticas | Manual |
| Play Store | No requerido | Requerido ($25) |
| Desarrollo | Más rápido | Más lento |
| Funcionamiento offline | ✅ | ✅ |
| Icono en pantalla | ✅ | ✅ |
| Notificaciones | ✅ | ✅ |

---

## 📱 Compatibilidad

### Navegadores Compatibles:
- ✅ Google Chrome (recomendado)
- ✅ Microsoft Edge
- ✅ Samsung Internet
- ⚠️ Firefox (instalación limitada)
- ❌ Safari iOS (sin instalación)

### Dispositivos:
- ✅ Android 5.0+
- ✅ Tablets Android
- ✅ Computadoras (Chrome)
- ⚠️ iOS (como web app, sin instalación)

---

## 🔄 Actualizaciones Futuras

- [ ] Exportación a PDF nativa
- [ ] Gráficos de ventas
- [ ] Sincronización entre dispositivos
- [ ] Modo oscuro
- [ ] Múltiples sucursales
- [ ] Notificaciones push
- [ ] Historial de precios
- [ ] Códigos de barras

---

## 🐛 Solución de Problemas

### No aparece el banner de instalación
- Verifica estar en Chrome
- Intenta instalación manual desde el menú (⋮)
- Asegúrate de tener conexión a internet

### Los datos no se guardan
- No borres el caché del navegador
- Verifica permisos de almacenamiento
- No uses modo incógnito

### La app no funciona offline
- Instala la app completamente primero
- Abre la app al menos una vez con internet
- Verifica que el Service Worker esté activo

---

## 📞 Soporte

Esta aplicación es de código abierto y autoalojada.
No hay servidor backend, todos los datos se almacenan localmente.

### Reportar problemas:
Abre un issue en el repositorio de GitHub con:
- Descripción del problema
- Pasos para reproducirlo
- Navegador y versión
- Sistema operativo

---

## 📄 Licencia

MIT License - Libre para uso comercial y personal

---

## 👨‍💻 Contribuir

Las contribuciones son bienvenidas:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/NuevaCaracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Abre un Pull Request

---

## 🙏 Agradecimientos

Diseñado específicamente para negocios nicaragüenses de venta de gas.

---

## 📸 Capturas de Pantalla

### Dashboard
Panel principal con métricas del día

### Inventario
Gestión completa de tanques de gas

### Ventas
Registro rápido de transacciones

### Reportes
Análisis detallado de tu negocio

---

## 🚀 Próximos Pasos

1. **Instala la app** en tu dispositivo Android
2. **Registra tu inventario** de tanques
3. **Agrega tus clientes** al sistema
4. **Empieza a registrar ventas** y monitorea tus ganancias
5. **Exporta reportes** regularmente como respaldo

---

## 🇳🇮 Hecho con ❤️ para Nicaragua

**GasControl Nicaragua** - Gestión profesional para tu negocio de gas

---

### Versión: 1.0.0
### Fecha: Enero 2025
### Estado: ✅ Producción
