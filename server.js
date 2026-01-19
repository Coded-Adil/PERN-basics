import express from 'express';

const app = express();
const PORT = 3000;

const router = express.Router();

app.use(express.json());

app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`${timestamp} ${req.method} ${req.url}`);
    next();
});

let cars = [
    { id: 1, make: 'Toyota', model: 'Camry', year: 2020, price: 24000 },
    { id: 2, make: 'Tesla', model: 'Model S', year: 2020, price: 75000 },
    { id: 3, make: 'Honda', model: 'Civic', year: 2021, price: 22000 },
];

app.get('/', (req, res) => {
    res.send('Hello from the Cars API!');
});

// Group Routes for /api/v1/cars
// app.get('/api/v1/cars', (req, res) => {
router.get('/', (req, res) => {
    res.json(cars);
});

// app.get('/api/v1/cars/:id', (req, res) => {
router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    
    const car = cars.find(c => c.id === id);
    if (car) {
        res.json(car);
    } else {
        res.status(404).send('Car not found');
    }
});

// app.post('/api/v1/cars', (req, res) => {
router.post('/', (req, res) => {
    const { make, model, year, price } = req.body;

    if (!make || !model || !year || !price) {
        return res.status(400).send('All fields are required: make, model, year, price');
    }

    const newCar = {
        id: cars.length + 1,
        make,
        model,
        year: Number(year),
        price: Number(price)
    };

    cars.push(newCar);
    res.status(201).json(newCar);
});

// app.put('/api/v1/cars/:id', (req, res) => {
router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = cars.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).send('Car not found');
    }

    const { make, model, year, price } = req.body;

    if (make) cars[index].make = make;
    if (model) cars[index].model = model;
    if (year) cars[index].year = Number(year);
    if (price) cars[index].price = Number(price);

    res.json(cars[index]);
});

// app.delete('/api/v1/cars/:id', (req, res) => {
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = cars.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).send('Car not found');
    }

    const deletedCar = cars.splice(index, 1)[0];
    res.json({ message: 'Car deleted', car: deletedCar });
});


app.use('/api/v1/cars', router);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});