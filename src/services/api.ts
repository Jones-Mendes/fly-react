import axios from "axios";

const instace = axios.create({
    baseURL: "https://e-commerce-api-u3rr.onrender.com"
})

export default instace;