package com.atmsimulation.controller;

import com.atmsimulation.model.Account;
import com.atmsimulation.service.ATMService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/atm")
public class ATMController {
    
    @Autowired
    private ATMService atmService;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> loginRequest) {
        String accountNumber = loginRequest.get("accountNumber");
        String pin = loginRequest.get("pin");
        
        Account account = atmService.authenticate(accountNumber, pin);
        
        if (account != null) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Login successful");
            response.put("accountNumber", account.getAccountNumber());
            response.put("name", account.getName());
            response.put("balance", account.getBalance());
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Invalid account number or PIN");
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PostMapping("/deposit")
    public ResponseEntity<?> deposit(@RequestBody Map<String, Object> depositRequest) {
        String accountNumber = (String) depositRequest.get("accountNumber");
        double amount = Double.parseDouble(depositRequest.get("amount").toString());
        
        boolean success = atmService.deposit(accountNumber, amount);
        
        Map<String, Object> response = new HashMap<>();
        if (success) {
            response.put("success", true);
            response.put("message", "Deposit successful");
            response.put("newBalance", atmService.checkBalance(accountNumber));
            return ResponseEntity.ok(response);
        } else {
            response.put("success", false);
            response.put("message", "Deposit failed");
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PostMapping("/withdraw")
    public ResponseEntity<?> withdraw(@RequestBody Map<String, Object> withdrawRequest) {
        String accountNumber = (String) withdrawRequest.get("accountNumber");
        double amount = Double.parseDouble(withdrawRequest.get("amount").toString());
        
        boolean success = atmService.withdraw(accountNumber, amount);
        
        Map<String, Object> response = new HashMap<>();
        if (success) {
            response.put("success", true);
            response.put("message", "Withdrawal successful");
            response.put("newBalance", atmService.checkBalance(accountNumber));
            return ResponseEntity.ok(response);
        } else {
            response.put("success", false);
            response.put("message", "Insufficient funds or withdrawal failed");
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PostMapping("/transfer")
    public ResponseEntity<?> transfer(@RequestBody Map<String, Object> transferRequest) {
        String fromAccount = (String) transferRequest.get("fromAccount");
        String toAccount = (String) transferRequest.get("toAccount");
        double amount = Double.parseDouble(transferRequest.get("amount").toString());
        
        boolean success = atmService.transfer(fromAccount, toAccount, amount);
        
        Map<String, Object> response = new HashMap<>();
        if (success) {
            response.put("success", true);
            response.put("message", "Transfer successful");
            response.put("newBalance", atmService.checkBalance(fromAccount));
            return ResponseEntity.ok(response);
        } else {
            response.put("success", false);
            response.put("message", "Transfer failed. Check account numbers and balance.");
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @GetMapping("/balance/{accountNumber}")
    public ResponseEntity<?> checkBalance(@PathVariable String accountNumber) {
        double balance = atmService.checkBalance(accountNumber);
        
        Map<String, Object> response = new HashMap<>();
        if (balance >= 0) {
            response.put("success", true);
            response.put("balance", balance);
            return ResponseEntity.ok(response);
        } else {
            response.put("success", false);
            response.put("message", "Account not found");
            return ResponseEntity.badRequest().body(response);
        }
    }
}