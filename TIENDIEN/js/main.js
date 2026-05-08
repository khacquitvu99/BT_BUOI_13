const btnTinhtien = document.getElementById("btn_TinhTien");
btnTinhtien.onclick = function () { 
    const txtHoTen = document.getElementById("txt_KhachHang").value;
    const txtSoDien = document.getElementById("txt_SoDien").value * 1;
    let pKetqua = document.getElementById("p_ketqua");

    let tienDien = 0;
    if (txtSoDien <= 50) {
        tienDien = txtSoDien * 500;
    }
    else if (txtSoDien <= 100) {
        tienDien = 50 * 500 + (txtSoDien - 50) * 650;
    }
    else if (txtSoDien <= 200) {
        tienDien = 50 * 500 + 50 * 650 + (txtSoDien - 100) * 850;
    }
    else if (txtSoDien <= 350) {
        tienDien = 50 * 500 + 50 * 650 + 100 * 850 + (txtSoDien - 200) * 1100;
    }
    else {
        tienDien = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (txtSoDien - 350) * 1300;
    }

    let result = tienDien.toLocaleString('vi-VN', {
        style: 'currency',
        currency: 'VND'
    });

    pKetqua.innerHTML = `Số tiền điện của: ${txtHoTen} là: ${result}`;
}
const btnNhapLai = document.getElementById("btn_NhapLai");
btnNhapLai.onclick = function () {
    document.getElementById("txt_KhachHang").value = "";
    document.getElementById("txt_SoDien").value = "";
    document.getElementById("p_ketqua").innerHTML = "";
}   