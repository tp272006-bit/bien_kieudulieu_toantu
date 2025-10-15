function thongtin() {
    let dk = document.getElementById('d').value;
    let cv = Math.PI * dk
    document.getElementById("ketqua").innerHTML = "ketqua: " + cv;
}
function thongtin1() {
    let a = document.getElementById("r").value;
    let b = Math.PI * a * 2;
    document.getElementById("Result").innerHTML = "Result: " + b;

}