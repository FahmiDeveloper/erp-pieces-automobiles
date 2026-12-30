package com.entreprise.gestion.controller;
import com.entreprise.gestion.model.Expense;
import com.entreprise.gestion.repository.ExpenseRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {
    private final ExpenseRepository repo;
    public ExpenseController(ExpenseRepository repo) { this.repo = repo; }

    @GetMapping public List<Expense> list() { return repo.findAll().stream().sorted((a,b)->{
        if (a.getDate()==null) return 1; if (b.getDate()==null) return -1; return b.getDate().compareTo(a.getDate());
    }).toList(); }
    @PostMapping public Expense create(@RequestBody Expense e) { e.setId(null); return repo.save(e); }
    @PutMapping("/{id}") public Expense update(@PathVariable Long id, @RequestBody Expense e) { e.setId(id); return repo.save(e); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
