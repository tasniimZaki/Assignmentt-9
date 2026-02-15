import { UserModel } from '../../DB/models/index.js';

export const profile = async (id) => {
    const user = await UserModel.findById(id);  
    return user;
};
