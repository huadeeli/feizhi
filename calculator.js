function switchCalculator(calculatorId) {
    // 隐藏所有计算器
    document.getElementById('jianhui').style.display = 'none';
    document.getElementById('jinzhou').style.display = 'none';
    document.getElementById('jiulong').style.display = 'none';
    
    // 显示当前计算器
    document.getElementById(calculatorId).style.display = 'block';

    // 重置所有按钮的背景色和文字颜色
    const buttons = document.querySelectorAll('.switch-buttons button');
    buttons.forEach(button => {
        button.style.backgroundColor = '#6c757d';
        button.style.color = 'white';
    });

    // 设置当前选中按钮的背景色和文字颜色
    const activeButton = document.querySelector(`.switch-buttons button[onclick="switchCalculator('${calculatorId}')"]`);
    if (activeButton) {
        activeButton.style.backgroundColor = '#007bff';
        activeButton.style.color = 'white';
    }
}

function calculateJianhui() {
    const fee = parseFloat(document.getElementById('fee-jianhui').value);
    const weight = parseFloat(document.getElementById('weight-jianhui').value);
    const price = parseFloat(document.getElementById('price-jianhui').value);
    const settleWeight = parseFloat(document.getElementById('settle-weight-jianhui').value);
    const tax = parseFloat(document.getElementById('tax-jianhui').value);
    const agencyFee = parseFloat(document.getElementById('agency-fee-jianhui').value);

    const factoryMoney = price * settleWeight - tax;
    const clientMoney = factoryMoney - (weight * fee);
    const agencyPayment = agencyFee * weight;

    document.getElementById('result-jianhui').innerHTML = `计算过程：<br>收厂钱 = ${price} × ${settleWeight} - <span class="tax">${tax}</span> = ${factoryMoney.toFixed(2)}<br>转客户钱 = ${factoryMoney.toFixed(2)} - (${weight} × ${fee}) = <span class="client-money">${clientMoney.toFixed(2)}</span><br>付中介费 = ${agencyFee} × ${weight} = ${agencyPayment.toFixed(2)}`;
}

function calculateJinzhou() {
    const fee = parseFloat(document.getElementById('fee-jinzhou').value);
    const grossWeight = parseFloat(document.getElementById('gross-weight-jinzhou').value);
    const tareWeight = parseFloat(document.getElementById('tare-weight-jinzhou').value);
    const price = parseFloat(document.getElementById('price-jinzhou').value);
    const settleWeight = parseFloat(document.getElementById('settle-weight-jinzhou').value);
    const tax = parseFloat(document.getElementById('tax-jinzhou').value);
    const agencyFee = parseFloat(document.getElementById('agency-fee-jinzhou').value);

    const weight = grossWeight - tareWeight;
    const factoryMoney = price * settleWeight - tax;
    const clientMoney = factoryMoney - (weight * fee);
    const agencyPayment = agencyFee * weight;

    document.getElementById('result-jinzhou').innerHTML = `计算过程：<br>司磅重量 = ${grossWeight} - ${tareWeight} = ${weight.toFixed(2)}<br>收厂钱 = ${price} × ${settleWeight} - <span class="tax">${tax}</span> = ${factoryMoney.toFixed(2)}<br>转客户钱 = ${factoryMoney.toFixed(2)} - (${weight.toFixed(2)} × ${fee}) = <span class="client-money">${clientMoney.toFixed(2)}</span><br>付中介费 = ${agencyFee} × ${weight.toFixed(2)} = ${agencyPayment.toFixed(2)}`;
}

function calculateJiulong() {
    const fee = parseFloat(document.getElementById('fee-jiulong').value);
    const weight = parseFloat(document.getElementById('weight-jiulong').value);
    const price = parseFloat(document.getElementById('price-jiulong').value);
    const settleWeight = parseFloat(document.getElementById('settle-weight-jiulong').value);
    const tax = parseFloat(document.getElementById('tax-jiulong').value);
    const freightSubsidy = parseFloat(document.getElementById('freight-subsidy-jiulong').value);
    const arrivalSubsidy = parseFloat(document.getElementById('arrival-subsidy-jiulong').value);
    const agencyFee = parseFloat(document.getElementById('agency-fee-jiulong').value);

    const factoryMoney = (price + arrivalSubsidy) * settleWeight - tax;
    const clientMoney = factoryMoney - (weight * fee) - (freightSubsidy * weight);
    const agencyPayment = agencyFee * weight;

    document.getElementById('result-jiulong').innerHTML = `计算过程：<br>收厂钱 = (${price} + ${arrivalSubsidy}) × ${settleWeight} - <span class="tax">${tax}</span> = ${factoryMoney.toFixed(2)}<br>转客户钱 = ${factoryMoney.toFixed(2)} - (${weight} × ${fee}) - (${weight} × ${freightSubsidy}) = <span class="client-money">${clientMoney.toFixed(2)}</span><br>付中介费 = ${agencyFee} × ${weight} = ${agencyPayment.toFixed(2)}`;
}