# Cloudflare Tunnels Configuración (Zero Trust)

Este directorio alberga la infraestructura necesaria para exponer los servicios locales de Odoo, MedusaJS y el Storefront a internet mediante **Cloudflare Tunnels**, evitando abrir puertos en tu router y mejorando la seguridad.

## Topología de enrutamiento:
- `shop.yourfocus.io` ➔ Storefront (Next.js - Puerto 3000)
- `admin.yourfocus.io` ➔ MedusaJS (Backend/Admin - Puerto 9000)
- `erp.yourfocus.io` ➔ Odoo (ERP - Puerto 8069)

---

## 🚀 Pasos para levantar el túnel desde cero

Dentro de esta misma carpeta (`infrastructure/cloudflare`), ejecuta los siguientes comandos usando el ejecutable `./cloudflared` (o tu instalación global si la tienes):

### 1. Iniciar sesión y autorizar dominio
```bash
./cloudflared tunnel login
```
*Este comando imprimirá un enlace. Ábrelo en tu navegador, inicia sesión en Cloudflare y autoriza tu dominio.*

Esto generará automáticamente un certificado de origen (`cert.pem`) en tu carpeta de usuario (usualmente `~/.cloudflared/cert.pem`).

### 2. Crear el túnel
Establece tu nuevo puente hacia Cloudflare dándole un nombre (por ejemplo, `ecommerce-tunnel`):
```bash
./cloudflared tunnel create ecommerce-tunnel
```
*Al ejecutarlo, te devolverá el ID del túnel (un UUID gigante como `cacb330c-9682-...`). A partir de ahora nos referiremos a él como `<TUNNEL-UUID>`. También generará el archivo de credenciales `~/.cloudflared/<TUNNEL-UUID>.json`.*

### 3. Crear los registros DNS (Subdominios)
Dile a Cloudflare que direcciones web deben apuntar hacia este túnel:
```bash
./cloudflared tunnel route dns <TUNNEL-UUID> shop.yourfocus.io
./cloudflared tunnel route dns <TUNNEL-UUID> admin.yourfocus.io
./cloudflared tunnel route dns <TUNNEL-UUID> erp.yourfocus.io
```

### 4. Preparar archivos locales (El Paso Crítico)

Como vamos a correr esto en **Docker**, necesitamos mover las credenciales generadas al entorno de este directorio.

1. **Copia el certificado:** (Necesario para ciertas operaciones SSL internas de Cloudflare)
   ```bash
   cp ~/.cloudflared/cert.pem ./cert.pem
   ```
2. **Copia tus credenciales:**
   ```bash
   cp ~/.cloudflared/<TUNNEL-UUID>.json ./<TUNNEL-UUID>.json
   ```
3. **Crea la configuración base:**
   Renombra o copia el archivo de ejemplo para que sea el oficial:
   ```bash
   cp config.yml.example config.yml
   ```
4. **Edita el archivo `config.yml`:**
   Abre `config.yml` y reemplaza todas las menciones de `<TUNNEL-UUID>` con tu ID real de túnel generado en el paso 2.

### 5. Iniciar Docker
Ahora que el archivo `config.yml`, el `.json` de credenciales y el certificado `cert.pem` están juntos en la misma carpeta, simplemente levanta el contendor:

```bash
docker compose up -d
```

Ya está todo listo. El contenedor se encargará de enrutar el tráfico seguro de internet hacia tu `localhost`.

---

## 🔒 Notas de Seguridad (.gitignore)
Por seguridad, el `.gitignore` de este directorio evita subir `cert.pem`, los archivos de credenciales `*.json` y el `config.yml` original. Comparte únicamente `config.yml.example` con tu equipo.
