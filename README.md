# Gpeople — HR Assistant

Plataforma de Recursos Humanos con dos módulos principales:

- **Asistente HR (RAG):** Chatbot que responde preguntas de colaboradores usando documentos internos de la empresa, procesados con Gemini AI.
- **PulseWork:** Check-in emocional diario anónimo con semáforo por departamento, tendencias y escalación automática de casos.

## Tecnologías

| Capa | Stack |
|---|---|
| Frontend | React 19 + Vite + React Router |
| Backend | Node.js + Express + Sequelize |
| Base de datos | MySQL |
| IA | Google Gemini API (embeddings + generación) |

## Roles

| Rol | Acceso |
|---|---|
| `colaborador` | Check-in diario, chatbot, historial de bienestar |
| `admin_empresa` | Dashboard, gestión de casos, colaboradores, documentos e invitaciones |
| `super_admin` | Vista global multi-empresa, knowledge base compartida |

## Instalación

### Requisitos
- Node.js 18+
- MySQL 8+
- API Key de [Google Gemini](https://aistudio.google.com/app/apikey)

### Backend

```bash
cd BE
npm install
cp .env.example .env   # completar con tus valores
npm run seed           # crea usuarios iniciales
npm run dev
```

### Frontend

```bash
cd FE/g-people
npm install
npm run dev
```

La app corre en `http://localhost:5173`

## Credenciales iniciales (seed)

| Usuario | Email | Password |
|---|---|---|
| Super Admin | super@gpeople.com | Admin2026! |
| Admin Empresa | admin@gpeople.com | Admin2026! |

> Cambiar las contraseñas en producción.

## Estructura

```
├── BE/                  # API REST (Express)
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/    # Gemini AI
│   │   └── middlewares/
│   └── seed.js
└── FE/g-people/         # SPA (React + Vite)
    └── src/
        ├── components/
        ├── pages/
        ├── services/
        └── routing/
```
