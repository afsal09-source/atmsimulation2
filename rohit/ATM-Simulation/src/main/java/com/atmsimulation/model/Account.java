package com.atmsimulation.model;

public class Account {
    private String accountNumber;
    private String pin;
    private double balance;
    private String name;
    private String email;
    
    // Default constructor
    public Account() {}
    
    // Constructor with parameters
    public Account(String accountNumber, String pin, double balance, String name, String email) {
        this.accountNumber = accountNumber;
        this.pin = pin;
        this.balance = balance;
        this.name = name;
        this.email = email;
    }
    
    // Getters and Setters
    public String getAccountNumber() {
        return accountNumber;
    }
    
    public void setAccountNumber(String accountNumber) {
        this.accountNumber = accountNumber;
    }
    
    public String getPin() {
        return pin;
    }
    
    public void setPin(String pin) {
        this.pin = pin;
    }
    
    public double getBalance() {
        return balance;
    }
    
    public void setBalance(double balance) {
        this.balance = balance;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    @Override
    public String toString() {
        return "Account{" +
                "accountNumber='" + accountNumber + '\'' +
                ", name='" + name + '\'' +
                ", balance=" + balance +
                '}';
    }
}