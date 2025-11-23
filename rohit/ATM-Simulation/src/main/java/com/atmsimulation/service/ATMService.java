package com.atmsimulation.service;

import com.atmsimulation.model.Account;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class ATMService {
    private Map<String, Account> accounts;
    
    public ATMService() {
        // Initialize with some sample accounts
        accounts = new HashMap<>();
        accounts.put("123456789", new Account("123456789", "1234", 5000.00, "John Doe", "john@example.com"));
        accounts.put("987654321", new Account("987654321", "5678", 2500.00, "Jane Smith", "jane@example.com"));
        accounts.put("111111111", new Account("111111111", "1121", 10000.00, "Bob Johnson", "bob@example.com"));
    }
    
    public Account authenticate(String accountNumber, String pin) {
        Account account = accounts.get(accountNumber);
        if (account != null && account.getPin().equals(pin)) {
            return account;
        }
        return null;
    }
    
    public boolean deposit(String accountNumber, double amount) {
        if (amount <= 0) {
            return false;
        }
        
        Account account = accounts.get(accountNumber);
        if (account != null) {
            account.setBalance(account.getBalance() + amount);
            return true;
        }
        return false;
    }
    
    public boolean withdraw(String accountNumber, double amount) {
        if (amount <= 0) {
            return false;
        }
        
        Account account = accounts.get(accountNumber);
        if (account != null && account.getBalance() >= amount) {
            account.setBalance(account.getBalance() - amount);
            return true;
        }
        return false;
    }
    
    public double checkBalance(String accountNumber) {
        Account account = accounts.get(accountNumber);
        if (account != null) {
            return account.getBalance();
        }
        return -1;
    }
    
    public boolean transfer(String fromAccount, String toAccount, double amount) {
        if (amount <= 0) {
            return false;
        }
        
        Account from = accounts.get(fromAccount);
        Account to = accounts.get(toAccount);
        
        if (from != null && to != null && from.getBalance() >= amount) {
            from.setBalance(from.getBalance() - amount);
            to.setBalance(to.getBalance() + amount);
            return true;
        }
        return false;
    }
    
    public Account getAccount(String accountNumber) {
        return accounts.get(accountNumber);
    }
}