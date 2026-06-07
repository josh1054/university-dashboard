Chart.register(ChartDataLabels);

const schoolData = {

    "輔仁大學":[1,1,1,1.4],
    "淡江大學":[3,3,3,3.5],
    "東吳大學":[0.8,0.8,0.7,0.9],
    "銘傳大學":[6,7,8,10],
    "實踐大學":[2,2,3,5],
    "中國文化大學":[2,2,3,6],
    "世新大學":[2,1,1,1],
    "臺北醫學大學":[0.5,7,8,8],
    "中原大學":[3,3,3,3],
    "大同大學":[0.6,0.5,0.7,1],
    "東海大學":[4,4,3,4],
    "靜宜大學":[5,5,6,9]

};

const rankingData = [

    {school:"銘傳大學",value:10},
    {school:"靜宜大學",value:9},
    {school:"臺北醫學大學",value:8},
    {school:"中國文化大學",value:6},
    {school:"實踐大學",value:5},
    {school:"東海大學",value:4},
    {school:"淡江大學",value:3.5},
    {school:"中原大學",value:3},
    {school:"輔仁大學",value:1.4},
    {school:"世新大學",value:1},
    {school:"大同大學",value:1},
    {school:"東吳大學",value:0.9}

];

const colors = rankingData.map(item => {

    const v = item.value;

    if (v >= 8) return "#e74c3c";   // 紅色（高）
    if (v >= 5) return "#f39c12";   // 橘色
    if (v >= 3) return "#3498db";   // 藍色
    if (v >= 1) return "#2ecc71";   // 綠色
    return "#95a5a6";              // 灰色（低）
});

const barChart = new Chart(
document.getElementById("barChart"),
{
    type:"bar",

    data:{
        labels: rankingData.map(x=>x.school),

        datasets:[{
            label:"114年 (%)",
            data: rankingData.map(x=>x.value),
            backgroundColor: colors,
            borderRadius: 6
        }]
    },

    options:{
        indexAxis:"y",

        plugins:{
            legend:{ display:false },
            datalabels:{
                anchor:'end',
                align:'right',
                formatter:(value)=>value+"%"
            }
        },

        scales:{
            x:{ beginAtZero:true }
        }
    }
});

const lineChart = new Chart(
    document.getElementById("lineChart"),
    {

        type:"line",

        data:{

            labels:["111","112","113","114"],

            datasets:[{
                label:"輔仁大學",
                data: schoolData["輔仁大學"],
                tension:0.3,
                pointRadius:6
            }]
        },

        options:{

            responsive:true,

            plugins:{
                datalabels:{
                    formatter:(value)=>value+"%"
                }
            },

            scales:{
                y:{
                    beginAtZero:true
                }
            }
        }
    }
);

const select = document.getElementById("schoolSelect");

select.addEventListener("change",function(){

    const school = this.value;

    lineChart.data.datasets[0].label = school;
    lineChart.data.datasets[0].data = schoolData[school];

    lineChart.update();

    document.getElementById("chartTitle").innerText =
        school + "歷年外國學生比例";

});

document.getElementById("resetBtn")
.addEventListener("click",()=>{

    select.value = "輔仁大學";

    lineChart.data.datasets[0].label="輔仁大學";
    lineChart.data.datasets[0].data=schoolData["輔仁大學"];

    lineChart.update();

    document.getElementById("chartTitle").innerText =
        "輔仁大學歷年外國學生比例";

});