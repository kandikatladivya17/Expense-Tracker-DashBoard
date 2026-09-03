package com.divya.expensetracker.controller;
import com.divya.expensetracker.entity.*;
import com.divya.expensetracker.repository.TransactionRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.*;
@RestController @RequestMapping("/api") @CrossOrigin(origins="http://localhost:5173")
public class TransactionController {
 private final TransactionRepository repo;
 public TransactionController(TransactionRepository repo){this.repo=repo;}
 @GetMapping("/health") public Map<String,String> health(){return Map.of("status","UP","message","Expense Tracker API is running");}
 @GetMapping("/transactions") public List<Transaction> all(){return repo.findAllByOrderByTransactionDateDescIdDesc();}
 @PostMapping("/transactions") public Transaction create(@RequestBody Transaction t){return repo.save(t);}
 @PutMapping("/transactions/{id}") public ResponseEntity<Transaction> update(@PathVariable Long id,@RequestBody Transaction x){
  return repo.findById(id).map(t->{t.setAmount(x.getAmount());t.setType(x.getType());t.setCategory(x.getCategory());t.setDescription(x.getDescription());t.setTransactionDate(x.getTransactionDate());return ResponseEntity.ok(repo.save(t));}).orElse(ResponseEntity.notFound().build());
 }
 @DeleteMapping("/transactions/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){if(!repo.existsById(id))return ResponseEntity.notFound().build();repo.deleteById(id);return ResponseEntity.noContent().build();}
 @GetMapping("/dashboard/summary") public Map<String,BigDecimal> summary(){
  BigDecimal income=BigDecimal.ZERO,expense=BigDecimal.ZERO;
  for(Transaction t:repo.findAll()){if(t.getType()==TransactionType.INCOME) income=income.add(t.getAmount()); else expense=expense.add(t.getAmount());}
  return Map.of("income",income,"expense",expense,"balance",income.subtract(expense));
 }
}