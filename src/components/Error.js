import { useRouteError } from "react-router";

const Error = () =>{
    const err = useRouteError();
    console.log(err);
    return(
        <div>
            <h1>Oops!!!!</h1>
            <h2>Unexpected error occured</h2>
            {err.status}:{err.statusText}
        </div>
    )
}

export default Error;