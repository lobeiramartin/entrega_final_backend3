import { Router } from "express";
import { generateUsers } from "../utils/mockingUsers.js";
import UserModel from "../dao/models/user.model.js";
import PetModel from "../dao/models/pet.model.js";
import AdoptionModel from "../dao/models/adoption.model.js";

const router = Router();

router.get("/mockingpets", async (req, res) => {
  try {
    const pets = await PetModel.find();
    res.json({ status: "success", payload: pets });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});

router.get("/mockingusers", async (req, res) => {
  try {
    const users = generateUsers(50);
    res.json({ status: "success", payload: users });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});

router.post("/generateData", async (req, res) => {
  try {
    const { users = 0, pets = 0 } = req.body;
    const mockUsers = generateUsers(users);
    await UserModel.insertMany(mockUsers);

    const mockPets = Array.from({ length: pets }, (_, i) => ({
      name: `Pet${i + 1}`,
      specie: "dog",
      age: Math.floor(Math.random() * 10) + 1
    }));
    await PetModel.insertMany(mockPets);

    res.json({
      status: "success",
      message: `${users} usuarios y ${pets} mascotas insertados correctamente`
    });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});

export default router;