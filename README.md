## API - Express.js + MongoDB
Пет-проект с api для заказа продуктов

## Запуск приложения

```bash
$ npm i
```
```bash
$ npm run dev
```

## Все роуты для запросов

Для пользователей:  
<br/>
POST: http://localhost:5353/user/signup  

POST: http://localhost:5353/user/signin

DELETE: http://localhost:5353/user/:id
<br/>
Для продуктов:
<br/>
GET: http://localhost:5353/products  

POST: http://localhost:5353/products  

GET: http://localhost:5353/products/:id  

PATCH: http://localhost:5353/products/:id  

DELETE: http://localhost:5353/products/:id
<br/>
Для заказов:
<br/>
GET: http://localhost:5353/orders  

POST: http://localhost:5353/orders

GET: http://localhost:5353/orders/:id

DELETE: http://localhost:5353/orders/:id
