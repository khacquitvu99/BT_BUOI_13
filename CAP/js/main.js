

const btntinh = document.getElementById('btn_tinh');
btntinh.onclick = function () {
    const txtLoaikh = document.getElementById('txt_loaikh');
    const txtMaKH = document.getElementById('txt_makh').value;
    const txtKetqua = document.getElementById('p_hienthi');
    let tongtien = 0;

    if (txtLoaikh.value === "1") {
        tongtien = canhan();
        txtKetqua.innerHTML = `Tổng tiền cáp của khách hàng ${txtMaKH} là: ${tongtien}$`;
    } else {
        tongtien = doanhnghiep();
        txtKetqua.innerHTML = `Tổng tiền cáp của khách hàng ${txtMaKH} là: ${tongtien}$`;
    }
}

const txtLoaikh = document.getElementById('txt_loaikh');
txtLoaikh.onchange = function () {
    const txtLoaikh = document.getElementById('txt_loaikh');
    const txtSoketnoi = document.getElementById('txt_soketnoi');

    if (txtLoaikh.value === "1") {
        txtSoketnoi.disabled = true;
    } else {
        txtSoketnoi.disabled = false;
    }
}

function canhan() {
    const txtSokenhcaocap = document.getElementById('txt_sokenhcaocap').value * 1;
    let tongtien = 0;
    tongtien = 4.5 + 20.5 + 7.5 * txtSokenhcaocap;
    return tongtien;
}
function doanhnghiep() {
    const txtSoketnoi = document.getElementById('txt_soketnoi');
    const txtSokenhcaocap = document.getElementById('txt_sokenhcaocap').value * 1;
    let tongtien = 0;

    if (txtSoketnoi.value <= 10) {
        tongtien = 15 + 75 + 50 * txtSokenhcaocap;
    } else {
        tongtien = 15 + (txtSoketnoi.value - 10) * 5 + 50 * txtSokenhcaocap;
    }
    return tongtien;
}
const btnnhaplai = document.getElementById('btn_nhaplai');
btnnhaplai.onclick = function () {
    document.getElementById('txt_makh').value = '';
    document.getElementById('txt_soketnoi').value = '';
    document.getElementById('txt_sokenhcaocap').value = '';
    document.getElementById('p_hienthi').innerHTML = '';
    document.getElementById('txt_loaikh').value = '1';
    document.getElementById('txt_soketnoi').disabled = true;
}