const form = document.getElementById('product-form');
const result = document.getElementById('result');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = {
        title: document.getElementById('title').value,
        price: Number(document.getElementById('price').value),
        description: document.getElementById('description').value
    };

    fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(product => {
        console.log(product);
        result.textContent = `Товар «${product.title}» успешно добавлен! ID: ${product.id}`;
        form.reset();
    })
    .catch(error => {
        result.textContent = 'Ошибка при добавлении товара!';
        console.error(error);
    });
});
