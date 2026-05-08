btnTinhdiem = document.getElementById("btn_tinhdiem");
btnTinhdiem.onclick = function () {
    let txtDiemchuan = document.getElementById("txt_diemchuan").value*1;
    let txtMon1 = document.getElementById("txt_mon1").value*1;
    let txtMon2 = document.getElementById("txt_mon2").value*1;
    let txtMon3 = document.getElementById("txt_mon3").value*1;
    let txtKhuvuc = document.getElementById("txt_khuvuc").value;
    let txtDoituong = document.getElementById("txt_doituong").value*1;
    let ketqua = document.getElementById("ketqua");


    let diemKhuVuc = tinhDiemKhuVuc(txtKhuvuc);
    let diemDoiTuong = tinhDiemDoiTuong(txtDoituong);
    let tongDiem = tinhTongDiem(txtMon1, txtMon2, txtMon3, diemKhuVuc, diemDoiTuong);
    ketqua.innerHTML = `Tổng điểm: ${tongDiem}<br>`;

    if (txtMon1 == 0 || txtMon2 == 0 || txtMon3 == 0) {
        ketqua.innerHTML += " Kết quả: Rớt (có điểm bằng 0)";
    } else if (tongDiem >= txtDiemchuan) {
        ketqua.innerHTML += " Kết quả: Đậu";
    } else {
        ketqua.innerHTML += " Kết quả: Rớt";
    }   
}

function tinhDiemKhuVuc(khuvuc) {
    switch (khuvuc) {
        case "A":
            return 2;
            break;
        case "B":
            return 1;
            break;
        case "C":
            return 0.5;
            break;
        default:
            return 0;
    }
}

function tinhDiemDoiTuong(doituong) {
    switch (doituong) {
        case 1:
            return 2.5;
            break;
        case 2:
            return 1.5;
            break;
        case 3:
            return 1;
            break;
        default:
            return 0;
    }
}

function tinhTongDiem(mon1, mon2, mon3, diemKhuVuc, diemDoiTuong) {
    return mon1 + mon2 + mon3 + diemKhuVuc + diemDoiTuong;
}
