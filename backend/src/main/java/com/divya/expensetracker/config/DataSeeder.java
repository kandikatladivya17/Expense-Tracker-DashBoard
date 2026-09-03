package com.divya.expensetracker.config;
import com.divya.expensetracker.entity.*;
import com.divya.expensetracker.repository.TransactionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDate;
@Configuration public class DataSeeder {
 @Bean CommandLineRunner seed(TransactionRepository r){return a->{if(r.count()==0){
  r.save(tx("4500.00",TransactionType.INCOME,"Salary","Monthly salary",1));
  r.save(tx("850.00",TransactionType.EXPENSE,"Food","Groceries",2));
  r.save(tx("1200.00",TransactionType.EXPENSE,"Rent","Monthly rent",5));
  r.save(tx("300.00",TransactionType.EXPENSE,"Transport","Travel",8));
 }};}
 private Transaction tx(String a,TransactionType t,String c,String d,int days){Transaction x=new Transaction();x.setAmount(new BigDecimal(a));x.setType(t);x.setCategory(c);x.setDescription(d);x.setTransactionDate(LocalDate.now().minusDays(days));return x;}
}