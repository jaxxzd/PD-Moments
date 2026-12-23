export interface Response<T> {
    message?: string,
    data: T // "T" usado como uma boa prática para simbolizar uma convenção de parâmetro utilizada. 
}
