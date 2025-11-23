class ATMSimulation {
    constructor() {
        this.currentUser = null;
        this.apiUrl = '/api/atm';
        this.initEventListeners();
    }
    
    initEventListeners() {
        // Login button
        document.getElementById('loginBtn').addEventListener('click', () => {
            this.login();
        });
        
        // Enter key for login
        document.getElementById('pin').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.login();
            }
        });
        
        // Withdraw button
        document.getElementById('withdrawBtn').addEventListener('click', () => {
            this.withdraw();
        });
        
        // Deposit button
        document.getElementById('depositBtn').addEventListener('click', () => {
            this.deposit();
        });
        
        // Transfer button
        document.getElementById('transferBtn').addEventListener('click', () => {
            this.transfer();
        });
    }
    
    async login() {
        const accountNumber = document.getElementById('accountNumber').value.trim();
        const pin = document.getElementById('pin').value.trim();
        const messageDiv = document.getElementById('loginMessage');
        
        if (!accountNumber || !pin) {
            this.showMessage(messageDiv, 'Please enter both account number and PIN', 'error');
            return;
        }
        
        try {
            messageDiv.innerHTML = '<div class="loading">Authenticating...</div>';
            
            const response = await fetch(`${this.apiUrl}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    accountNumber: accountNumber,
                    pin: pin
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.currentUser = {
                    accountNumber: accountNumber,
                    name: data.name,
                    balance: data.balance
                };
                
                this.showMessage(messageDiv, 'Login successful!', 'success');
                
                // Update UI with user info
                document.getElementById('userName').textContent = data.name;
                document.getElementById('userAccount').textContent = accountNumber;
                document.getElementById('userBalance').textContent = data.balance.toFixed(2);
                
                // Show main menu after a short delay
                setTimeout(() => {
                    this.showScreen('mainMenuScreen');
                    messageDiv.innerHTML = '';
                }, 1000);
            } else {
                this.showMessage(messageDiv, data.message || 'Login failed', 'error');
            }
        } catch (error) {
            this.showMessage(messageDiv, 'Network error. Please try again.', 'error');
            console.error('Login error:', error);
        }
    }
    
    async checkBalance() {
        if (!this.currentUser) {
            this.showScreen('loginScreen');
            return;
        }
        
        try {
            const response = await fetch(`${this.apiUrl}/balance/${this.currentUser.accountNumber}`);
            const data = await response.json();
            
            if (data.success) {
                document.getElementById('balanceAmount').textContent = data.balance.toFixed(2);
                this.showScreen('balanceScreen');
                
                // Update balance in main menu
                this.currentUser.balance = data.balance;
                document.getElementById('userBalance').textContent = data.balance.toFixed(2);
            } else {
                alert(data.message || 'Failed to retrieve balance');
            }
        } catch (error) {
            alert('Network error. Please try again.');
            console.error('Balance check error:', error);
        }
    }
    
    async withdraw() {
        const amount = parseFloat(document.getElementById('withdrawAmount').value);
        const messageDiv = document.getElementById('withdrawMessage');
        
        if (!amount || amount <= 0) {
            this.showMessage(messageDiv, 'Please enter a valid amount', 'error');
            return;
        }
        
        if (amount > this.currentUser.balance) {
            this.showMessage(messageDiv, 'Insufficient funds', 'error');
            return;
        }
        
        try {
            messageDiv.innerHTML = '<div class="loading">Processing withdrawal...</div>';
            
            const response = await fetch(`${this.apiUrl}/withdraw`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    accountNumber: this.currentUser.accountNumber,
                    amount: amount
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.showMessage(messageDiv, `Successfully withdrew ₹${amount.toFixed(2)}`, 'success');
                
                // Update current user balance
                this.currentUser.balance = data.newBalance;
                
                // Update balance display
                document.getElementById('userBalance').textContent = data.newBalance.toFixed(2);
                
                // Clear input field
                document.getElementById('withdrawAmount').value = '';
                
                // Return to main menu after delay
                setTimeout(() => {
                    this.showScreen('mainMenuScreen');
                }, 1500);
            } else {
                this.showMessage(messageDiv, data.message || 'Withdrawal failed', 'error');
            }
        } catch (error) {
            this.showMessage(messageDiv, 'Network error. Please try again.', 'error');
            console.error('Withdraw error:', error);
        }
    }
    
    quickWithdraw(amount) {
        document.getElementById('withdrawAmount').value = amount;
        this.withdraw();
    }
    
    async deposit() {
        const amount = parseFloat(document.getElementById('depositAmount').value);
        const messageDiv = document.getElementById('depositMessage');
        
        if (!amount || amount <= 0) {
            this.showMessage(messageDiv, 'Please enter a valid amount', 'error');
            return;
        }
        
        try {
            messageDiv.innerHTML = '<div class="loading">Processing deposit...</div>';
            
            const response = await fetch(`${this.apiUrl}/deposit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    accountNumber: this.currentUser.accountNumber,
                    amount: amount
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.showMessage(messageDiv, `Successfully deposited $${amount.toFixed(2)}`, 'success');
                
                // Update current user balance
                this.currentUser.balance = data.newBalance;
                
                // Update balance display
                document.getElementById('userBalance').textContent = data.newBalance.toFixed(2);
                
                // Clear input field
                document.getElementById('depositAmount').value = '';
                
                // Return to main menu after delay
                setTimeout(() => {
                    this.showScreen('mainMenuScreen');
                }, 1500);
            } else {
                this.showMessage(messageDiv, data.message || 'Deposit failed', 'error');
            }
        } catch (error) {
            this.showMessage(messageDiv, 'Network error. Please try again.', 'error');
            console.error('Deposit error:', error);
        }
    }
    
    async transfer() {
        const toAccount = document.getElementById('toAccount').value.trim();
        const amount = parseFloat(document.getElementById('transferAmount').value);
        const messageDiv = document.getElementById('transferMessage');
        
        if (!toAccount) {
            this.showMessage(messageDiv, 'Please enter recipient account number', 'error');
            return;
        }
        
        if (!amount || amount <= 0) {
            this.showMessage(messageDiv, 'Please enter a valid amount', 'error');
            return;
        }
        
        if (amount > this.currentUser.balance) {
            this.showMessage(messageDiv, 'Insufficient funds', 'error');
            return;
        }
        
        try {
            messageDiv.innerHTML = '<div class="loading">Processing transfer...</div>';
            
            const response = await fetch(`${this.apiUrl}/transfer`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fromAccount: this.currentUser.accountNumber,
                    toAccount: toAccount,
                    amount: amount
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.showMessage(messageDiv, `Successfully transferred $${amount.toFixed(2)} to ${toAccount}`, 'success');
                
                // Update current user balance
                this.currentUser.balance = data.newBalance;
                
                // Update balance display
                document.getElementById('userBalance').textContent = data.newBalance.toFixed(2);
                
                // Clear input fields
                document.getElementById('toAccount').value = '';
                document.getElementById('transferAmount').value = '';
                
                // Return to main menu after delay
                setTimeout(() => {
                    this.showScreen('mainMenuScreen');
                }, 1500);
            } else {
                this.showMessage(messageDiv, data.message || 'Transfer failed', 'error');
            }
        } catch (error) {
            this.showMessage(messageDiv, 'Network error. Please try again.', 'error');
            console.error('Transfer error:', error);
        }
    }
    
    logout() {
        this.currentUser = null;
        document.getElementById('accountNumber').value = '';
        document.getElementById('pin').value = '';
        this.showScreen('loginScreen');
    }
    
    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show the requested screen
        document.getElementById(screenId).classList.add('active');
        
        // Clear any messages
        document.querySelectorAll('.message').forEach(msg => {
            msg.innerHTML = '';
        });
    }
    
    showMessage(element, message, type) {
        element.textContent = message;
        element.className = 'message ' + type;
        // Add typing effect
        element.style.width = '0';
        element.style.animation = 'none';
        setTimeout(() => {
            element.style.animation = 'typing 1s steps(20) forwards';
        }, 10);
    }
}

// Initialize the ATM simulation when the page loads
document.addEventListener('DOMContentLoaded', function() {
    window.atm = new ATMSimulation();
});

// Global function to show screens (for inline onclick handlers)
function showScreen(screenId) {
    if (window.atm) {
        window.atm.showScreen(screenId);
    }
}

// Global function for quick withdraw
function quickWithdraw(amount) {
    if (window.atm) {
        window.atm.quickWithdraw(amount);
    }
}

// Global function to check balance
function checkBalance() {
    if (window.atm) {
        window.atm.checkBalance();
    }
}

// Global function to logout
function logout() {
    if (window.atm) {
        window.atm.logout();
    }
}