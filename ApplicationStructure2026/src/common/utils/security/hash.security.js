import { genSalt, hash } from "bcrypt";
import { SALT_ROUND } from "../../../../config/config.service.js";
import * as argon2 from 'argon2'
import { HashApproachEnum } from "../../enums/security.enum.js";

export const compareHash = async ({ plaintext, cipherText , approach = HashApproachEnum.bcrypt } = {}) => {
    let match = false;
    switch (approach) {
        case HashApproachEnum.argon2:
            match = await argon2.verify( cipherText , plaintext)
            break;

        default:
            const generatedSalt = await genSalt(salt, minor)
            match= await compare(plaintext, cipherText)
            break;
    }

    return match

}