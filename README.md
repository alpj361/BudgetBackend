# Budgetlum AI Backend

Backend proxy server para proteger las API keys de OpenAI, Grok y otros servicios de IA.

## 🚀 Deploy en Render

1. **Crear un nuevo servicio Web Service en Render**
   - Conecta tu repositorio o sube manualmente
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`

2. **Configurar variables de entorno en Render**
   ```
   OPENAI_API_KEY=sk-your-actual-key
   GROK_API_KEY=xai-your-actual-key (opcional)
   NODE_ENV=production
   ALLOWED_ORIGINS=https://your-app-url.com,https://localhost:8081
   ```

3. **Configurar CORS**
   - En producción, actualiza `ALLOWED_ORIGINS` con tu dominio
   - Para desarrollo local: `http://localhost:8081`

## 🔧 Desarrollo Local

1. **Instalar dependencias**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   # Editar .env con tus API keys
   ```

3. **Ejecutar servidor**
   ```bash
   # Modo desarrollo (con auto-reload)
   npm run dev

   # Modo producción
   npm start
   ```

4. **Verificar que funcione**
   ```bash
   curl http://localhost:3000/health
   ```

## 📡 API Endpoints

### Health Check
```
GET /health
Response: { status: 'ok', service: 'budgetlum-ai-backend' }
```

### OpenAI Chat
```
POST /api/chat
Body:
{
  "messages": [
    { "role": "system", "content": "You are a helpful assistant" },
    { "role": "user", "content": "Hello!" }
  ],
  "options": {
    "model": "gpt-4-turbo-preview",
    "temperature": 0.7,
    "maxTokens": 1000
  }
}

Response:
{
  "content": "Hello! How can I help you?",
  "usage": {
    "promptTokens": 20,
    "completionTokens": 8,
    "totalTokens": 28
  }
}
```

### Grok Chat
```
POST /api/grok
Body:
{
  "messages": [
    { "role": "user", "content": "Hello!" }
  ],
  "options": {
    "model": "grok-3-beta",
    "temperature": 0.7,
    "maxTokens": 2048
  }
}
```

## 🔒 Seguridad

- ✅ API keys almacenadas solo en el servidor
- ✅ CORS configurable
- ✅ Validación de entrada
- ✅ Manejo de errores

## 🧪 Testing

```bash
# Test OpenAI
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "Say hello in Spanish"}
    ],
    "options": {
      "temperature": 0.7,
      "maxTokens": 100
    }
  }'
```

## 📝 Notas

- El puerto se configura automáticamente para Render
- Para desarrollo local, usa puerto 3000
- Cambiar modelos según disponibilidad y costo

