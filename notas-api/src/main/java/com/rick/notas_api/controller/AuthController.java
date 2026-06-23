package com.rick.notas_api.controller;

import com.rick.notas_api.models.Usuario;
import com.rick.notas_api.security.JwtUtil;
import com.rick.notas_api.service.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;


@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final UsuarioService service;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;


    @GetMapping()
    public List<Usuario> verUsuarios(){
        return service.verUsuarios();
    }

    @PostMapping("/registrar")
    public Usuario registar(@RequestBody Usuario usuario){
        return service.registrar(usuario);
    }


    @PostMapping("/login")
    public ResponseEntity<  Map<String, Object>> logar(@RequestBody Usuario usuarioLogin) {
        Optional<Usuario> encontrado = service.procurarEmail(usuarioLogin.getEmail());

        if (encontrado.isPresent()) {
            Usuario usuario = encontrado.get();

            if (passwordEncoder.matches(usuarioLogin.getSenha(), usuario.getSenha())) {
                String token = jwtUtil.gerarToken(usuario.getEmail());

                Map<String, Object> resposta = new HashMap<>();
                resposta.put("token", token);
                resposta.put("id", usuario.getId());

                return ResponseEntity.ok(resposta);
            } else {
                return ResponseEntity.status(401).body(null);
            }
        }

        return ResponseEntity.status(404).body(null);
    }
}
