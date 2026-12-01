fetch("./plants.json")
.then(reponse=>reponse.json())
.then(data=>
{
    console.log(data.plants)
}
)
