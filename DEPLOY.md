# 🚀 Deploy del Backend AI en Render

## Paso 1: Preparar el Backend

1. Asegúrate de tener todos los archivos del backend en la carpeta `backend-ai/`:
   - `server.js`
   - `package.json`
   - `.env.example`
   - `README.md`
   - `render.yaml`

## Paso 2: Subir a Render

### Opción A: Desde Git (Recomendado)

1. **Agrega la carpeta backend al repositorio** (si no está):
   ```bash
   git add backend-ai/
   git commit -m "Add AI backend"
   git push
   ```

2. **En Render Dashboard**:
   - Ve a https://dashboard.render.com
   - Click "New +" → "Web Service"
   - Conecta tu repositorio
   - Configura:
     - **Name**: `budgetlum-ai-backend`
     - **Root Directory**: `backend-ai`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`

### Opción B: Manual (Sin Git)

1. **En Render Dashboard**:
   - Click "New +" → "Web Service"
   - Selecciona "Public Git repository" o "Deploy from a custom repository"
   - Sube los archivos manualmente

## Paso 3: Configurar Variables de Entorno

En Render Dashboard → tu servicio → "Environment":

```
OPENAI_API_KEY=sk-proj-tu-key-real-aqui
GROK_API_KEY=xai-tu-key-real-aqui (opcional)
NODE_ENV=production
ALLOWED_ORIGINS=https://budgetlum.onrender.com,http://localhost:8081
```

**⚠️ IMPORTANTE**: Usa tus API keys reales, no las de ejemplo.

## Paso 4: Obtener la URL del Backend

Una vez desplegado, Render te dará una URL como:
```
https://budgetlum-ai-backend.onrender.com
```

## Paso 5: Configurar el Frontend

1. **Crea un archivo `.env` en la raíz del proyecto** (si no existe):
   ```bash
   # .env
   EXPO_PUBLIC_AI_BACKEND_URL=https://budgetlum-ai-backend.onrender.com
   ```

2. **O agrega la variable en tu proceso de build**:
   - En Expo/Vercel/etc, agrega la variable de entorno
   - `EXPO_PUBLIC_AI_BACKEND_URL` = URL de tu backend en Render

## Paso 6: Verificar que Funcione

1. **Verifica el backend**:
   ```bash
   curl https://budgetlum-ai-backend.onrender.com/health
   ```

2. **Prueba el chat**:
   ```bash
   curl -X POST https://budgetlum-ai-backend.onrender.com/api/chat \
     -H "Content-Type: application/json" \
     -d '{
       "messages": [
         {"role": "user", "content": "Di hola en español"}
       ]
     }'
   ```

3. **Verifica el frontend**:
   - Ejecuta la app web
   - Intenta usar el chat con Bussy
   - Debería funcionar sin errores

## 🔧 Troubleshooting

### "Failed to use backend service"
- Verifica que la URL del backend sea correcta
- Verifica que el backend esté corriendo en Render
- Revisa los logs en Render Dashboard

### "Backend API error: 500"
- Revisa los logs en Render Dashboard
- Verifica que las API keys estén configuradas correctamente
- Verifica el formato de los mensajes

### CORS Errors
- Verifica que `ALLOWED_ORIGINS` incluya tu dominio
- Asegúrate de usar HTTPS en producción

## 📝 Notas Importantes

- **Render Free Tier**: Después de 15 min de inactividad, el servicio se "duerme"
- **Primera petición**: Puede tardar ~30 segundos (cold start)
- **Actualizar backend**: Push a git o re-deploy manual en Render
- **Logs**: `Render Dashboard → tu servicio → Logs`

## ✅ Checklist de Deploy

- [ ] Backend desplegado en Render
- [ ] Variables de entorno configuradas
- [ ] URL del backend obtenida
- [ ] Frontend configurado con la URL
- [ ] Health check funciona
- [ ] Chat funciona en web
- [ ] No hay errores en consola

