package com.rick.notas_api.service;

import com.rick.notas_api.models.Usuario;
import com.rick.notas_api.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UsuarioService {

    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;

    public List<Usuario> verUsuarios(){
        return repository.findAll();
    }

    public Optional<Usuario> procurarUsuario(Long id){
        return repository.findById(id);
    }

    public Optional<Usuario> procurarEmail(String email){
        return repository.findByEmail(email);
    }

    public Usuario registrar(Usuario usuario){
        usuario.setSenha(passwordEncoder.encode(usuario.getSenha()));
        return repository.save(usuario);
    }



    public boolean deletarUsuario(String email){
        Optional<Usuario> usuario = repository.findByEmail(email);

        if (usuario.isPresent()){
            repository.delete(usuario.get());
            return true;
        }
        return false;

    }
}
