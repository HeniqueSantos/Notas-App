package com.rick.notas_api.service;

import com.rick.notas_api.models.Nota;
import com.rick.notas_api.models.Usuario;
import com.rick.notas_api.repository.NotasRepository;
import com.rick.notas_api.repository.UsuarioRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;


@Service
@AllArgsConstructor
public class NotaService {

    private final NotasRepository repository;
    private final UsuarioRepository usuarioRepository;

    public List<Nota> buscarNotasDosUsuarios(Long usuarioId){
        return repository.findByUsuario_Id(usuarioId);
    }

    public Nota criarNota(Nota nota) {
        Usuario usuario = usuarioRepository.findById(nota.getUsuario().getId())
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
        nota.setUsuario(usuario);
        return repository.save(nota);
    }

    public Optional<Nota> editarNota(Long id, Nota notaAtualizada){
        return repository.findById(id).map(nota -> {
            nota.setTitulo(notaAtualizada.getTitulo());
            nota.setConteudo(notaAtualizada.getConteudo());
            return repository.save(nota);
        });
    }

    public boolean deletarNota(Long id){
        if(repository.existsById(id)){
            repository.deleteById(id);
            return true;
        }
        return false;
    }
}
