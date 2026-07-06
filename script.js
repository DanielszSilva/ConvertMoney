

const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")
const currencyToSelect = document.querySelector(".currency-to-select")


const convertValues = async () => {

    const inputCurrencyValue = Number(
        document.querySelector(".value-to-convert").value
    )
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert") //valor real
    const currencyValueConverted = document.getElementById("currency-value")      // valor de outras moedas

    //ASYNC AWAIT
    const data = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL").then(response => response.json())


    // valores fixos das moedas em relação ao real (1 unidade em real)


    const dolarToday = Number(data.USDBRL.high)
    const euroToday = Number(data.EURBRL.high)
    const btcToday = Number(data.BTCBRL.high)
    const realToday = 1

    let currencyFromRate = 1
    let currencyToRate = 1
    let localeTo = "pt-BR"
    let currencyCodeTo = "BRL"

    // taxa da moeda de origem

    if (currencySelect.value == "dolar") {
        currencyFromRate = dolarToday
    }

    if (currencySelect.value == "euro") {
        currencyFromRate = euroToday
    }

    // if (currencySelect.value == "libra") {
    //     currencyFromRate = libraToday
    // }

    if (currencySelect.value == "btc") {
        currencyFromRate = btcToday
    }

    if (currencySelect.value == "real") {
        currencyFromRate = realToday
    }

    // taxa da moeda de destino

    if (currencyToSelect.value == "dolar") {
        currencyToRate = dolarToday
        localeTo = "en-US"
        currencyCodeTo = "USD"
    }

    if (currencyToSelect.value == "euro") {
        currencyToRate = euroToday
        localeTo = "de-DE"
        currencyCodeTo = "EUR"
    }

    // if (currencyToSelect.value == "libra") {
    //     currencyToRate = libraToday
    //     localeTo = "en-GB"
    //     currencyCodeTo = "GBP"
    // }

    if (currencyToSelect.value == "btc") {
        currencyToRate = btcToday
        localeTo = "en-US"
        currencyCodeTo = "BTC"
    }

    if (currencyToSelect.value == "real") {
        currencyToRate = realToday
        localeTo = "pt-BR"
        currencyCodeTo = "BRL"
    }


    // conversão (valor digitado × taxa origem ÷ taxa destino)

    const convertedValue = (inputCurrencyValue * currencyFromRate) / currencyToRate


    // exibe o valor convertido

    currencyValueConverted.innerHTML = new Intl.NumberFormat(localeTo, {
        style: "currency",
        currency: currencyCodeTo
    }).format(convertedValue)

    // exibe o valor digitado com formatação da moeda de origem


    let localeFrom = "pt-BR"
    let currencyCodeFrom = "BRL"

    if (currencySelect.value == "dolar") {
        localeFrom = "en-US"
        currencyCodeFrom = "USD"
    }

    if (currencySelect.value == "euro") {
        localeFrom = "de-DE"
        currencyCodeFrom = "EUR"
    }

    // if (currencySelect.value == "libra") {
    //     localeFrom = "en-GB"
    //     currencyCodeFrom = "GBP"
    // }

    if (currencySelect.value == "btc") {
        localeFrom = "en-US"
        currencyCodeFrom = "BTC"
    }

    if (currencySelect.value == "real") {
        localeFrom = "pt-BR"
        currencyCodeFrom = "BRL"
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat(localeFrom, {
        style: "currency",
        currency: currencyCodeFrom
    }).format(inputCurrencyValue)

}


function changeCurrency() {

    const currencyName = document.querySelector(".currency")
    const currencyImage = document.getElementById("real-img")

    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dólar Americno"
        currencyImage.src = "./assets/dolar.png"
    }

    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/euro.png"
    }

    // if (currencySelect.value == "libra") {
    //     currencyName.innerHTML = "Libra"
    //     currencyImage.src = "./assets/libra.png"
    // }

    if (currencySelect.value == "btc") {
        currencyName.innerHTML = "BitCoin"
        currencyImage.src = "./assets/bitcoin.png"
    }

    if (currencySelect.value == "real") {
        currencyName.innerHTML = "Real Brasileiro"
        currencyImage.src = "./assets/real.png"
    }

    convertValues()
}


function changeCurrencyTo() {


    const currencyNameTo = document.getElementById("currency-name")
    const currencyImageTo = document.querySelector(".dolar-img")

    if (currencyToSelect.value == "dolar") {
        currencyNameTo.innerHTML = "Dólar Americano"
        currencyImageTo.src = "./assets/dolar.png"
    }

    if (currencyToSelect.value == "euro") {
        currencyNameTo.innerHTML = "Euro"
        currencyImageTo.src = "./assets/euro.png"
    }

    // if (currencyToSelect.value == "libra") {
    //     currencyNameTo.innerHTML = "Libra"
    //     currencyImageTo.src = "./assets/libra.png"
    // }

    if (currencyToSelect.value == "btc") {
        currencyNameTo.innerHTML = "BitCoin"
        currencyImageTo.src = "./assets/bitcoin.png"
    }

    if (currencyToSelect.value == "real") {
        currencyNameTo.innerHTML = "Real Brasileiro"
        currencyImageTo.src = "./assets/real.png"
    }

    convertValues()
}


currencySelect.addEventListener("change", changeCurrency)
currencyToSelect.addEventListener("change", changeCurrencyTo)

convertButton.addEventListener("click", convertValues)























