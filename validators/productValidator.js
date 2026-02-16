import Joi from 'joi';

export const createProductSchema = Joi.object({
    name: Joi.string().min(2).max(255).required(),
    description: Joi.string().allow(''),
    price: Joi.number().min(0).required(),
    category: Joi.string().max(100),
    isAvailable: Joi.boolean()
});

export const updateProductSchema = createProductSchema.fork(Object.keys(createProductSchema.describe().keys),
    (schema) => schema.optional());

console.log(createProductSchema.describe());


//fork մեթոդը Joi-ում թույլ է տալիս փոփոխել schema-ի որոշ դաշտերի validation կանոնները։
//createProductSchema.describe()  վերադարձնում է schema-ի մանրամասները
//.keys) schema-ի բոլոր դաշտերի object
//Object.keys()բոլոր դաշտերի անունների array
//յուրաքանչյուր դաշտ պետք է դառնա optional, նույնիսկ եթե create schema-ում required էր։