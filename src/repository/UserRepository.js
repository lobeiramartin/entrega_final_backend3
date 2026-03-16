import GenericRepository from "./GenericRepository.js";

export default class UserRepository extends GenericRepository {
  constructor(dao) {
    super(dao);
  }

  getUserByEmail = (email) => {
    return this.getBy({ email });
  };

  getUserById = (id) => {
    return this.getBy({ _id: id });
  };

  createUser = (userData) => {
    return this.create(userData);
  };

  updateUser = (id, updateData) => {
    return this.update(id, updateData);
  };

  deleteUser = (id) => {
    return this.delete(id);
  };
}