# BCP Messaging Center Frontend — Updated

React + Vite frontend for the BCP Messaging Center microservices project.

## Run

```bash
npm install
copy .env.example .env
npm run dev
```

Default URL: http://localhost:5173

Set:

```env
VITE_API_BASE_URL=http://localhost:8080
```

The frontend calls the Spring Cloud Gateway.

## Exact Survey DTO

The Create Survey form now matches the supplied backend DTOs exactly.

`SurveyRequest`:

```json
{
  "title": "Employee Satisfaction Survey",
  "description": "Annual feedback",
  "createdBy": "admin",
  "questions": [
    {
      "question": "How satisfied are you?",
      "optionOne": "Very satisfied",
      "optionTwo": "Satisfied",
      "optionThree": "Not satisfied"
    }
  ]
}
```

`question`, `optionOne`, and `optionTwo` are required by the backend; `optionThree` is optional.

## Important

Endpoint paths are centralized in page components and can be adjusted if your Gateway routes use different prefixes. The UI is designed around the BCP backend workflow: employees → surveys → campaigns → approval → blast → notification flow.
