package dev.aniket.movies;

import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;


@Repository
public interface MovieRepository extends MongoRepository<Movie, ObjectId> {

   //Dynamic Query Method
   public Optional<Movie> findMovieByImdbId(String imdbId);
}
