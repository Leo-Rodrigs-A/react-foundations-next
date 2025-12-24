import LikeButton from "./like-button";


function Header({title}) {
    return <h1>{title ? title : "não tem prop title"}</h1>;
}

export default function HomePage(){
    const names = ["Ada Lovelace", "Grace Hopper", "Margareth Hamilton"];
    

    

    return <div>
        <Header title="Develop. Preview. Ship." />
        <ul>
            {names.map((name, index) => <li key={index}>{name}</li>)}
        </ul>
        <LikeButton />
    </div>
}