let btnTinh = document.getElementById("btn_tinh");
btnTinh.onclick = function () {
    let txtHoten = document.getElementById("txt_hoten");
    let txtThunhap = document.getElementById("txt_thunhap").value * 1;
    let txtPhuthuoc = document.getElementById("txt_phuthuoc").value * 1;
    let ketqua = document.getElementById("ketqua");
    let thueTNCN = 0;
    let thuNhapChiuThue = txtThunhap - 4e6 - txtPhuthuoc * 1.6e6;

    if (thuNhapChiuThue <= 0) {
        thueTNCN = 0;
    } else if (thuNhapChiuThue <= 60e6) {
        thueTNCN = thuNhapChiuThue * 0.05;
    } else if (thuNhapChiuThue <= 120e6) {
        thueTNCN = 60e6 * 0.05 + (thuNhapChiuThue - 60e6) * 0.1;
    } else if (thuNhapChiuThue <= 210e6) {
        thueTNCN = 60e6 * 0.05 + 60e6 * 0.1 + (thuNhapChiuThue - 120e6) * 0.15;
    } else if (thuNhapChiuThue <= 384e6) {
        thueTNCN = 60e6 * 0.05 + 60e6 * 0.1 + 90e6 * 0.15 + (thuNhapChiuThue - 210e6) * 0.2;
    } else if (thuNhapChiuThue <= 624e6) {
        thueTNCN = 60e6 * 0.05 + 60e6 * 0.1 + 90e6 * 0.15 + 174e6 * 0.2 + (thuNhapChiuThue - 384e6) * 0.25;
    } else if (thuNhapChiuThue <= 960e6) {
        thueTNCN = 60e6 * 0.05 + 60e6 * 0.1 + 90e6 * 0.15 + 174e6 * 0.2 + 240e6 * 0.25 + (thuNhapChiuThue - 624e6) * 0.3;
    } else {
        thueTNCN = 60e6 * 0.05 + 60e6 * 0.1 + 90e6 * 0.15 + 174e6 * 0.2 + 240e6 * 0.25 + 336e6 * 0.3 + (thuNhapChiuThue - 960e6) * 0.35;
    }

    let result = thueTNCN.toLocaleString('vi-VN', {
        style: 'currency',
        currency: 'VND'
    });

    ketqua.innerHTML = `Thuế TNCN của ${txtHoten.value} là: ${result}`;
}
const btnReset = document.getElementById("btn_reset");
btnReset.onclick = function () {
    document.getElementById("txt_hoten").value = "";
    document.getElementById("txt_thunhap").value = "";
    document.getElementById("txt_phuthuoc").value = "";
    document.getElementById("ketqua").innerHTML = "";
};
