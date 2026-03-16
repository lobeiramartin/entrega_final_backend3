import GenericRepository from "./GenericRepository.js";

export default class PetRepository extends GenericRepository {
  constructor(dao) {
    super(dao);
  }

  getPetById = (id) => {
    return this.getBy({ _id: id });
  };

  createPet = (petData) => {
    return this.create(petData);
  };

  updatePet = (id, updateData) => {
    return this.update(id, updateData);
  };

  deletePet = (id) => {
    return this.delete(id);
  };
}