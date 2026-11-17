package repository;

import model.Vestibular;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LivroRepository extends JpaRepository<Vestibular, Long> {
}
