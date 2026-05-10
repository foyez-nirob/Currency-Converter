
for (let currency in countryList) {
    console.log(countryList[currency]);
}

const selects = document.querySelectorAll(".select_container select");


for (let select of selects) {
    for (let curr in countryList) {
        let newOption = document.createElement("option");
        newOption.value = curr;
        newOption.innerText = curr;
        if (select.name === "from" && curr === "USD") {
            newOption.selected = "selected";
        }
        else if (select.name === "to" && curr === "BDT") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change", (e) => {
        updateFlag(e.currentTarget);
    });
}


const updateFlag = (element) => {
    let currCode = countryList[element.value]
    let newImage = `https://flagsapi.com/${currCode}/flat/64.png`;

    element.parentElement.querySelector("img").src = newImage;
    console.log(element);
}