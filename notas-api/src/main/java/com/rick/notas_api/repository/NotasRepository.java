package com.rick.notas_api.repository;

import com.rick.notas_api.models.Nota;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotasRepository extends JpaRepository<Nota, Long> {
    List<Nota> findByUsuario_Id(Long usuarioId);
}
