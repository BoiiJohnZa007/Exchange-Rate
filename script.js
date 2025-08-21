const CURRENCIES = [
  { code: "USD", name: "US Dollar" },
  { code: "EUR", name: "Euro" },
  { code: "THB", name: "Thai Baht" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "KHR", name: "Cambodian Riel" },
  { code: "LAK", name: "Lao Kip" },
  { code: "VND", name: "Vietnamese Đồng" },
  { code: "MMK", name: "Burmese Kyat" },
  { code: "MYR", name: "Malaysian Ringgit" },
  { code: "SGD", name: "Singapore" },
  { code: "IDR", name: "Indonesian Rupiah" },
  { code: "PHP", name: "Philippine Peso" },
  { code: "KRW", name: "South Korean Won" },
  { code: "BND", name: "Brunei Dollar" },
  { code: "GBP", name: "Pound Sterling" },
  { code: "INR", name: "Indian Rupee" },
  { code: "ISK", name: "Icelandic Króna" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "BWP", name: "Botswana Pula" },
  { code: "NGN", name: "Nigerian Naira" },
  { code: "NZD", name: "New Zealand Dollar" },
  { code: "NOK", name: "Norwegian Krone" },
  { code: "PGK", name: "Papua New Guinean Kina" },
  { code: "PKR", name: "Pakistani Rupee" },
  { code: "PLN", name: "Polish Złoty" }
]

function populateSelect(selectEl, items, opts) {
  const selected = opts?.selected ?? null
  const sortBy = opts?.sortBy ?? "code"
  const labelFn = opts?.label ?? ((i) => `${i.code} - ${i.name}`)

  const list = sortBy
    ? [...items].sort((a, b) =>
        String(a[sortBy]).localeCompare(String(b[sortBy]))
      )
    : items

  const frag = document.createDocumentFragment()
  for (const item of list) {
    const opt = new Option(
      labelFn(item),
      item.code,
      false,
      item.code === selected
    )
    frag.appendChild(opt)
  }
  selectEl.innerHTML = ""
  selectEl.appendChild(frag)
}

const currencyEl_one = document.getElementById("currency-one")
const currencyEl_two = document.getElementById("currency-two")

populateSelect(currencyEl_one, CURRENCIES, { selected: "USD" })
// populateSelect(currencyEl_one, CURRENCIES, { selected: "EUR" }); ใส่ argument ผิดต้องแก้เป็นแบบด้านล่าง
populateSelect(currencyEl_two, CURRENCIES, { selected: "EUR" })

function calculate() {
  const currency_one = currencyEl_one.value
  const currency_two = currencyEl_two.value

  // fetch(`https://api.exchangerate-api.com/v4/lastest/${currency_one}`) เขียน url ผิดต้องแก้เป็นแบบด้านล่าง ต้องเป็น latest ไม่ใช่ lastest
  fetch(`https://api.exchangerate-api.com/v4/latest/${currency_one}`)
    .then((res) => res.json())
    .then((data) => {
      const rate = data.rates[currency_two]
      document.getElementById(
        "rate"
      //).innerText = `1 ${currency_one} = ${rate} ${currency_two}`
      ).innerText = `1 ${currency_one} is equal to`
      document.getElementById(
        "rate_result"
      //).innerText = `1 ${currency_one} = ${rate} ${currency_two}`
      ).innerText = `${rate} ${currency_two}`
      // document.getElementById("amount_two").value = (
      //   document.getElementById("amount_one").value * rate
      // ).toFixed(2) เขียน id ผิดต้องแก้เป็นแบบด้านล่าง
      document.getElementById("amount-two").value = (
        document.getElementById("amount-one").value * rate
      ).toFixed(2)
    })
}

document.getElementById("amount-one").addEventListener("input", calculate)
document.getElementById("amount-two").addEventListener("input", calculate)
currencyEl_one.addEventListener("change", calculate)
currencyEl_two.addEventListener("change", calculate)

document.getElementById("swap").addEventListener("click", () => {
  const t = currencyEl_one.value
  currencyEl_one.value = currencyEl_two.value
  currencyEl_two.value = t
  calculate()
})
calculate()
