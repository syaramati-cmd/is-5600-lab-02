/* add your code here */

document.addEventListener('DOMContentLoaded', () => {
    const stocksData = JSON.parse(stockContent); 
    const userData = JSON.parse(userContent); 

    const deleteButton = document.querySelector('#btnDelete');
    const saveButton = document.querySelector('#btnSave');

    /**
     * Renders the user list
     */
    function generateUserList(users, stocks) {
        const userList = document.querySelector('.user-list');
        userList.innerHTML = ''; 

        users.forEach(({ user, id }) => {
            const listItem = document.createElement('li');
            listItem.innerText = `${user.lastname}, ${user.firstname}`;
            listItem.setAttribute('id', id);
            userList.appendChild(listItem);
        });

        userList.addEventListener('click', (event) =>
            handleUserListClick(event, users, stocks)
        );
    }

    /**
     * Handles clicking on a user
     */
    function handleUserListClick(event, users, stocks) {
        const userId = event.target.id;
        if (!userId) return;

        const user = users.find(u => u.id == userId);
        if (user) {
            populateForm(user);
            renderPortfolio(user, stocks);
        }
    }

    /**
     * Populates the user form
     */
    function populateForm({ user, id }) {
        document.querySelector('#userID').value = id;
        document.querySelector('#firstname').value = user.firstname;
        document.querySelector('#lastname').value = user.lastname;
        document.querySelector('#address').value = user.address;
        document.querySelector('#city').value = user.city;
        document.querySelector('#email').value = user.email;
    }

    /**
     * Renders the user's portfolio (FIXED ✅)
     */
    function renderPortfolio(user, stocks) {
        const portfolioList = document.querySelector('.portfolio-list');

        // ✅ ALWAYS rebuild the header row so it doesn’t get removed
        portfolioList.innerHTML = `
            <h3>Symbol</h3>
            <h3># Shares</h3>
            <h3>Actions</h3>
        `;

        const { portfolio } = user;

        if (!portfolio || portfolio.length === 0) {
            portfolioList.innerHTML += '<p>No portfolio items available.</p>';
            return;
        }

        portfolio.forEach(({ symbol, owned }) => {
            const row = document.createElement('div');
            row.classList.add('portfolio-row');

            const symbolEl = document.createElement('p');
            const sharesEl = document.createElement('p');
            const actionEl = document.createElement('button');

            symbolEl.textContent = symbol;
            sharesEl.textContent = owned;
            actionEl.textContent = 'View';
            actionEl.setAttribute('id', symbol);
            actionEl.classList.add('view-button');

            row.appendChild(symbolEl);
            row.appendChild(sharesEl);
            row.appendChild(actionEl);

            portfolioList.appendChild(row);
        });

        portfolioList.addEventListener('click', (event) =>
            handlePortfolioClick(event, stocks)
        );
    }

    /**
     * Handles clicking "View" for stocks
     */
    function handlePortfolioClick(event, stocks) {
        if (event.target.tagName === 'BUTTON' && event.target.classList.contains('view-button')) {
            const symbol = event.target.id;
            viewStock(symbol, stocks);
        }
    }

    /**
     * Displays the stock details
     */
    function viewStock(symbol, stocks) {
        const stockDetails = stocks.find(s => s.symbol === symbol);
        if (!stockDetails) {
            console.error(`Stock ${symbol} not found.`);
            return;
        }

        document.querySelector('#stockName').textContent = stockDetails.name;
        document.querySelector('#stockSector').textContent = stockDetails.sector;
        document.querySelector('#stockIndustry').textContent = stockDetails.subIndustry;
        document.querySelector('#stockAddress').textContent = stockDetails.address;
        document.querySelector('#logo').src = `logos/${symbol}.svg`;
    }

    /**
     * Delete user
     */
    deleteButton.addEventListener('click', (event) => {
        event.preventDefault();
        const userId = document.querySelector('#userID').value;

        const userIndex = userData.findIndex(user => user.id == userId);
        if (userIndex > -1) {
            userData.splice(userIndex, 1);
            generateUserList(userData, stocksData);
            clearFormAndPortfolio();
        }
    });

    /**
     * Save user
     */
    saveButton.addEventListener('click', (event) => {
        event.preventDefault();
        const userId = document.querySelector('#userID').value;

        const user = userData.find(u => u.id == userId);
        if (user) {
            user.user.firstname = document.querySelector('#firstname').value;
            user.user.lastname = document.querySelector('#lastname').value;
            user.user.address = document.querySelector('#address').value;
            user.user.city = document.querySelector('#city').value;
            user.user.email = document.querySelector('#email').value;

            generateUserList(userData, stocksData);
        }
    });

    /**
     * Clear form + portfolio
     */
    function clearFormAndPortfolio() {
        document.querySelector('#userID').value = '';
        document.querySelector('#firstname').value = '';
        document.querySelector('#lastname').value = '';
        document.querySelector('#address').value = '';
        document.querySelector('#city').value = '';
        document.querySelector('#email').value = '';
        document.querySelector('.portfolio-list').innerHTML = `
            <h3>Symbol</h3>
            <h3># Shares</h3>
            <h3>Actions</h3>
            <p>No portfolio items available.</p>
        `;
    }

    // ✅ Start the dashboard
    generateUserList(userData, stocksData);
});
