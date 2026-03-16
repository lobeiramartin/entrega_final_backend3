import GenericRepository from "./GenericRepository.js";

export default class AdoptionRepository extends GenericRepository {
  constructor(dao) {
    super(dao);
  }

  getAdoptionById = (id) => {
    return this.getBy({ _id: id });
  };

  createAdoption = (adoptionData) => {
    return this.create(adoptionData);
  };

  updateAdoption = (id, updateData) => {
    return this.update(id, updateData);
  };

  deleteAdoption = (id) => {
    return this.delete(id);
  };
}