package com.divya.expensetracker.entity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
@Entity @Table(name="transactions")
public class Transaction {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,precision=12,scale=2) private BigDecimal amount;
 @Enumerated(EnumType.STRING) @Column(nullable=false) private TransactionType type;
 @Column(nullable=false) private String category;
 private String description;
 @Column(name="transaction_date",nullable=false) private LocalDate transactionDate;
 public Transaction(){}
 public Long getId(){return id;} public BigDecimal getAmount(){return amount;} public TransactionType getType(){return type;}
 public String getCategory(){return category;} public String getDescription(){return description;} public LocalDate getTransactionDate(){return transactionDate;}
 public void setId(Long v){id=v;} public void setAmount(BigDecimal v){amount=v;} public void setType(TransactionType v){type=v;}
 public void setCategory(String v){category=v;} public void setDescription(String v){description=v;} public void setTransactionDate(LocalDate v){transactionDate=v;}
}