package com.rick.notas_api.controller;

import com.rick.notas_api.models.Nota;
import com.rick.notas_api.service.NotaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/notas")
@RequiredArgsConstructor
public class NotaControler {

    private final NotaService service;

    @GetMapping("/{id}")
    public List<Nota> buscarNotas(@PathVariable Long id){
       return service.buscarNotasDosUsuarios(id);
    }

    @PostMapping
    public Nota criarNota(@RequestBody Nota nota){
        return service.criarNota(nota);
    }

    @PutMapping("/{id}  ")
    public ResponseEntity<Nota> editarNota(@PathVariable Long id, @RequestBody Nota notaNova){
        Optional<Nota> achado = service.editarNota(id, notaNova);

        return achado.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public boolean deletarNota(@PathVariable Long id){
        return service.deletarNota(id);
    }

}
