let orders = JSON.parse(localStorage.getItem('orders')) || [];

const endPoint = "https://crudcrud.com/api/";
const token = "71fcadcf16114f4bac6524379dfe88d6";
const siteName = "restaurantOrders";
const apiUrl = endPoint + token + "/" + siteName;

function updateLocalStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

window.onload = function () {
  if (orders.length > 0) {
    displayOrdersFromLocalStorage();
  } else {
    displayOrders();
  }

  document.getElementById('order-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const tableNumber = document.getElementById('table-number').value;
    const dish = document.getElementById('dish').value;
    const price = document.getElementById('price').value;

    const order = { tableNumber, dish, price };

    axios.post(apiUrl, order)
      .then((response) => {
        orders.push(response.data);
        updateLocalStorage();
        displayOrders();
      })
      .catch((error) => {
        console.error(error);
      });
  });
}

function displayOrdersFromLocalStorage() {
  const orderTableBody = document.getElementById('order-table-body');
  orderTableBody.innerHTML = '';

  orders.forEach((order) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${order.tableNumber}</td>
      <td>${order.dish}</td>
      <td>${order.price}</td>
      <td>
        <button onclick="updateOrder('${order._id}')">Update</button>
        <button onclick="deleteOrder('${order._id}')">Delete</button>
      </td>
    `;
    orderTableBody.appendChild(row);
  });
}

function displayOrders() {
  axios.get(apiUrl)
    .then((response) => {
      orders = response.data;
      updateLocalStorage();

      const orderTableBody = document.getElementById('order-table-body');
      orderTableBody.innerHTML = '';

      orders.forEach((order) => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${order.tableNumber}</td>
          <td>${order.dish}</td>
          <td>${order.price}</td>
          <td>
            <button onclick="updateOrder('${order._id}')">Update</button>
            <button onclick="deleteOrder('${order._id}')">Delete</button>
          </td>
        `;
        orderTableBody.appendChild(row);
      });
    })
    .catch((error) => {
      console.error(error);
    });
}

function updateOrder(id) {
  const newTableNumber = prompt('Enter new table number:');
  const newDish = prompt('Enter new dish:');
  const newPrice = prompt('Enter new price:');

  const updatedOrder = {
    tableNumber: newTableNumber,
    dish: newDish,
    price: newPrice
  };

  axios.put(`${apiUrl}/${id}`, updatedOrder)
    .then(() => {
      const index = orders.findIndex(order => order._id === id);
      orders[index] = { ...orders[index], ...updatedOrder };
      updateLocalStorage();
      displayOrders();
    })
    .catch((error) => {
      console.error(error);
    });
}

function deleteOrder(id) {
  axios.delete(`${apiUrl}/${id}`)
    .then(() => {
      orders = orders.filter(order => order._id !== id);
      updateLocalStorage();
      displayOrders();
    })
    .catch((error) => {
      console.error(error);
    });
}