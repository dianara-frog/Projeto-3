function tabuada() {
	let numero = Number(prompt("Introduz um número:"))
	console.log("Tabuada do "+numero)
	for (let i=0; i<=10; i++){
		if (i==0){
			continue;
		}
		console.log(numero+"x"+i+"="+(numero*i))
		if (i==10) {
			break
		}
	} 
	console.log("Contagem decrescente:")
	for (let i=10; i>=1; i--) {
		console.log(i);
	}
