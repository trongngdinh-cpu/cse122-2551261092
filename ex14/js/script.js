const wonders = [
    {
        name: 'Vịnh Hạ Long',
        image: '1-vinh-ha-long.jpg',
        width: 960,
        height: 673,
        description: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
    },
    {
        name: 'Hang Sơn Đoòng',
        image: '2-son-doong.jpg',
        width: 960,
        height: 1218,
        description: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
    },
    {
        name: 'Thác Bản Giốc',
        image: '3-thac-ban-gioc.jpg',
        width: 960,
        height: 554,
        description: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
    },
    {
        name: 'Fansipan',
        image: '4-fansipan.jpg',
        width: 960,
        height: 869,
        description: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
    },
    {
        name: 'Đồng bằng sông Cửu Long',
        image: '5-mekong.jpg',
        width: 960,
        height: 644,
        description: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
    },
    {
        name: 'Động Phong Nha',
        image: '6-phong-nha.jpg',
        width: 960,
        height: 720,
        description: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
    }
];

const createCard = ({ name, image, width, height, description }, index) => `
    <article class="the">
      <img src="images/${image}" alt="${name}" width="${width}" height="${height}">
      <div class="noi-dung">
        <h2>${index + 1}. ${name}</h2>
        <p>${description}</p>
      </div>
    </article>`;

document.getElementById('luoi-ky-quan').innerHTML = wonders.map(createCard).join('');
