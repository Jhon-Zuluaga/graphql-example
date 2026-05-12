import { tasks } from "./sample";

import User from "./models/User.js";

export const resolvers = {
  Query: {
    hello: () => {
      return "Hello pin";
    },
    greet: (root, args, context) => {
      console.log(context);
      return `Hello ${args.name}!`;
    },

    tasks: () => {
      return tasks;
    },
    
    async Users(){
      const users = await User.find();
      return users;
    }
  },

  Mutation: {
    createTask(_, { input }) {
      input._id = tasks.length;
      tasks.push(input);
      return input;
    },

    async createUser(_, { input }) {
      const newUser = new User(input)
      await newUser.save();
      return newUser;
    },

    async deleteUser(_, {_id}){
      const deleteUser = await User.findByIdAndDelete(_id);
      return deleteUser;
    },

    async updateUser(_, { _id, input}){
      const updateUser = await User.findByIdAndUpdate(_id, input, { new: true });
      return updateUser;
    }
  },
};
