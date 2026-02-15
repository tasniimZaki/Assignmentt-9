import { SALT_ROUND } from "../../../config/config.service.js";
import { HashApproachEnum } from "../../common/enums/security.enum.js";
import { ProviderEnum } from "../../common/enums/user.enum.js";
import { ConflictException } from "../../common/utils/index.js";
import { encrypt } from "../../common/utils/security/encryption.security.js";
import { UserModel , findOne } from "../../DB/index.js";
import {hash , compare, genSalt } from 'bcrypt'

export const signup = async (inputs) => {


    const{ username, email, password, phone } = inputs;

    const checkUserExist = await findOne({
    model: UserModel,
    filter: { email }
})
    if(checkUserExist){
        throw ConflictException({ message: 'Email exist' })
    }
    const salt = await genSalt(SALT_ROUND , 'a')
    const user = await createOne({
    model: UserModel,
    data: [{ 
         username,
         email, 
         password: await generateHash(password),
         phone: await encrypt(phone),
         provider: ProviderEnum.System
        }]
})
    return user
}



export const login = async (inputs) => {


  const user = await findOne({
    model: UserModel,
    filter: { email, password },
    select: "-password",
    options: {
        lean: false
    }
});

if (!user) {
    throw NotFoundException({ message: 'Invalid login credentials' })
}

if (! await compareHash({plainText: password ,cipherText:  user.password})) {
    throw NotFoundException({ message: 'Invalid login credentials' })
}

return ( match ,user )
}
