const express = require('express')
const app = express()
const port = 3000
const products = require('./data/Products');

// Middleware para parsear el body
app.use(express.json());
// Middleware para permitir CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Hello',
        timestamp: new Date().toISOString(),
        status: 'Success',

    });
});

app.get('/products', (req, res) => {
    res.json({
        message: 'Products',
        timestamp: new Date().toISOString(),
        status: 'Success',
        products: products
    })

});

app.get('/products/:id', (req, res) => {
    const { id } = req.params;
    const product = products.find((product) => product.id === id);
    if (!product) {
        return res.status(404).json({
        message: 'Producto no encontrado',
        timestamp: new Date().toISOString(),
        status: 'Error'
    });
    }

    res.json({
    message: 'Product',
    timestamp: new Date().toISOString(),
    status: 'Success',
    product: product
    });
});


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

