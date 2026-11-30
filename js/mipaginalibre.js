    const components = [
      {
        id: "cpu", label: "Procesador", icon: "🧠", hint: "El cerebro de tu PC",
        options: [
          { name: "AMD Ryzen 5 5600", price: 2399, socket: "AM4", watts: 65 },
          { name: "AMD Ryzen 7 5700X3D", price: 4199, socket: "AM4", watts: 105 },
          { name: "AMD Ryzen 5 7600", price: 3999, socket: "AM5", watts: 65 },
          { name: "AMD Ryzen 5 9600X", price: 5499, socket: "AM5", watts: 65 },
          { name: "AMD Ryzen 7 7800X3D", price: 7799, socket: "AM5", watts: 120 },
          { name: "AMD Ryzen 7 9800X3D", price: 9999, socket: "AM5", watts: 120 },
          { name: "AMD Ryzen 9 9950X3D", price: 16999, socket: "AM5", watts: 170 },
          { name: "Intel Core i5-12400F", price: 2799, socket: "LGA1700", watts: 65 },
          { name: "Intel Core i5-14600KF", price: 5799, socket: "LGA1700", watts: 181 },
          { name: "Intel Core i7-14700K", price: 8999, socket: "LGA1700", watts: 253 },
          { name: "Intel Core Ultra 5 245K", price: 5999, socket: "LGA1851", watts: 159 },
          { name: "Intel Core Ultra 7 265K", price: 8999, socket: "LGA1851", watts: 250 },
          { name: "Intel Core Ultra 9 285K", price: 13999, socket: "LGA1851", watts: 250 }
        ]
      },
      {
        id: "gpu", label: "Tarjeta gráfica", icon: "🎮", hint: "Potencia para tus juegos",
        options: [
          { name: "AMD Radeon RX 7600 8 GB", price: 5999, watts: 165, length: 270 },
          { name: "AMD Radeon RX 7700 XT 12 GB", price: 8999, watts: 245, length: 300 },
          { name: "AMD Radeon RX 7800 XT 16 GB", price: 10999, watts: 263, length: 320 },
          { name: "AMD Radeon RX 9070 16 GB", price: 12999, watts: 220, length: 300 },
          { name: "AMD Radeon RX 9070 XT 16 GB", price: 14999, watts: 304, length: 330 },
          { name: "NVIDIA GeForce RTX 4060 8 GB", price: 6599, watts: 115, length: 250 },
          { name: "NVIDIA GeForce RTX 4070 SUPER 12 GB", price: 14999, watts: 220, length: 300 },
          { name: "NVIDIA GeForce RTX 5070 12 GB", price: 13999, watts: 250, length: 300 },
          { name: "NVIDIA GeForce RTX 5070 Ti 16 GB", price: 18999, watts: 300, length: 330 },
          { name: "NVIDIA GeForce RTX 5080 16 GB", price: 27999, watts: 360, length: 340 },
          { name: "NVIDIA GeForce RTX 5090 32 GB", price: 55999, watts: 575, length: 360 }
        ]
      },
      {
        id: "motherboard", label: "Tarjeta madre", icon: "🧩", hint: "Conecta todos tus componentes",
        options: [
          { name: "Gigabyte B550M DS3H (AM4, DDR4, mATX)", price: 1899, socket: "AM4", ram: "DDR4", formFactor: "mATX" },
          { name: "MSI MAG B550 Tomahawk (AM4, DDR4, ATX)", price: 2999, socket: "AM4", ram: "DDR4", formFactor: "ATX" },
          { name: "Gigabyte B650M DS3H (AM5, DDR5, mATX)", price: 2999, socket: "AM5", ram: "DDR5", formFactor: "mATX" },
          { name: "MSI MAG B650 Tomahawk WIFI (AM5, DDR5, ATX)", price: 4999, socket: "AM5", ram: "DDR5", formFactor: "ATX" },
          { name: "ASUS ROG Crosshair X870E Hero (AM5, DDR5, ATX)", price: 13999, socket: "AM5", ram: "DDR5", formFactor: "ATX" },
          { name: "ASRock X870E Taichi (AM5, DDR5, E-ATX)", price: 12999, socket: "AM5", ram: "DDR5", formFactor: "E-ATX" },
          { name: "MSI PRO B760M-P (LGA1700, DDR4, mATX)", price: 2299, socket: "LGA1700", ram: "DDR4", formFactor: "mATX" },
          { name: "MSI MAG Z790 Tomahawk (LGA1700, DDR5, ATX)", price: 5999, socket: "LGA1700", ram: "DDR5", formFactor: "ATX" },
          { name: "ASUS PRIME B860M-A (LGA1851, DDR5, mATX)", price: 3999, socket: "LGA1851", ram: "DDR5", formFactor: "mATX" },
          { name: "MSI MAG Z890 Tomahawk WIFI (LGA1851, DDR5, ATX)", price: 6999, socket: "LGA1851", ram: "DDR5", formFactor: "ATX" }
        ]
      },
      {
        id: "ram", label: "Memoria RAM", icon: "💾", hint: "Memoria para multitarea",
        options: [
          { name: "16 GB (2×8) DDR4 3200 MHz", price: 799, ram: "DDR4" },
          { name: "32 GB (2×16) DDR4 3200 MHz", price: 1399, ram: "DDR4" },
          { name: "64 GB (2×32) DDR4 3600 MHz", price: 2799, ram: "DDR4" },
          { name: "16 GB (2×8) DDR5 5600 MHz", price: 1199, ram: "DDR5" },
          { name: "32 GB (2×16) DDR5 6000 MHz", price: 1999, ram: "DDR5" },
          { name: "32 GB (2×16) DDR5 6400 MHz", price: 2499, ram: "DDR5" },
          { name: "64 GB (2×32) DDR5 6000 MHz", price: 3999, ram: "DDR5" },
          { name: "96 GB (2×48) DDR5 6400 MHz", price: 5999, ram: "DDR5" }
        ]
      },
      {
        id: "storage", label: "Almacenamiento", icon: "🚀", hint: "Espacio rápido para tus juegos",
        options: [
          { name: "SSD SATA 1 TB", price: 999 },
          { name: "SSD NVMe 500 GB Gen 3", price: 699 },
          { name: "SSD NVMe 1 TB Gen 3", price: 1099 },
          { name: "SSD NVMe 1 TB Gen 4", price: 1499 },
          { name: "SSD NVMe 2 TB Gen 4", price: 2499 },
          { name: "SSD NVMe 4 TB Gen 4", price: 4999 },
          { name: "SSD NVMe 2 TB Gen 5", price: 4999 },
          { name: "HDD 2 TB 7200 RPM", price: 1499 },
          { name: "HDD 4 TB 7200 RPM", price: 2499 }
        ]
      },
      {
        id: "psu", label: "Fuente de poder", icon: "⚡", hint: "Energía segura para tu equipo",
        options: [
          { name: "550 W 80+ Bronze", price: 999, watts: 550 },
          { name: "650 W 80+ Bronze", price: 1299, watts: 650 },
          { name: "750 W 80+ Gold", price: 1899, watts: 750 },
          { name: "850 W 80+ Gold", price: 2399, watts: 850 },
          { name: "1000 W 80+ Gold, ATX 3.1", price: 3299, watts: 1000 },
          { name: "1200 W 80+ Platinum, ATX 3.1", price: 5499, watts: 1200 },
          { name: "1600 W 80+ Platinum", price: 9999, watts: 1600 }
        ]
      },
      {
        id: "case", label: "Gabinete", icon: "🖥️", hint: "Espacio y ventilación",
        options: [
          { name: "Micro-ATX compacto (GPU 300 mm)", price: 999, length: 300, formFactors: ["mATX", "ITX"] },
          { name: "Mid-tower airflow (GPU 360 mm)", price: 1699, length: 360, formFactors: ["ATX", "mATX", "ITX"] },
          { name: "Mid-tower panorámico (GPU 400 mm)", price: 2499, length: 400, formFactors: ["ATX", "mATX", "ITX"] },
          { name: "Full tower E-ATX (GPU hasta 450 mm)", price: 4999, length: 450, formFactors: ["E-ATX", "ATX", "mATX", "ITX"] },
          { name: "Mini-ITX compacto (GPU 320 mm)", price: 2999, length: 320, formFactors: ["ITX"] }
        ]
      },
      {
        id: "cooler", label: "Disipador CPU", icon: "❄️", hint: "Mantén temperaturas bajo control",
        options: [
          { name: "Disipador incluido / básico", price: 0 },
          { name: "Torre de aire 120 mm", price: 699 },
          { name: "Torre doble 120 mm", price: 1299 },
          { name: "Refrigeración líquida AIO 240 mm", price: 1899 },
          { name: "Refrigeración líquida AIO 360 mm", price: 2999 },
          { name: "Refrigeración líquida AIO 420 mm", price: 3999 }
        ]
      },
      {
        id: "fans", label: "Ventiladores", icon: "🌀", hint: "Flujo de aire y refrigeración",
        options: [
          { name: "Sin ventiladores adicionales", price: 0 },
          { name: "1 ventilador PWM 120 mm", price: 199 },
          { name: "Pack de 3 ventiladores PWM 120 mm", price: 599 },
          { name: "Pack de 3 ventiladores ARGB 120 mm", price: 999 },
          { name: "Pack de 3 ventiladores PWM 140 mm", price: 899 }
        ]
      }
    ];

    const selected = Object.fromEntries(components.map(function (component) {
      return [component.id, 0];
    }));
    const money = new Intl.NumberFormat("es-MX", {
      style: "currency", currency: "MXN", maximumFractionDigits: 0
    });

    function renderParts() {
      const container = document.getElementById("parts");
      container.innerHTML = components.map(function (component) {
        const options = component.options.map(function (option, index) {
          return '<option value="' + index + '">' + option.name + " · " + money.format(option.price) + "</option>";
        }).join("");
        return '<article class="part">' +
          '<div class="part-icon" aria-hidden="true">' + component.icon + "</div>" +
          '<div class="part-name">' + component.label + '<span class="part-hint">' + component.hint + "</span></div>" +
          '<select id="select-' + component.id + '" aria-label="' + component.label + '">' + options + "</select>" +
          '<div class="price" id="price-' + component.id + '">' + money.format(component.options[0].price) + '<small>referencial</small></div>' +
          "</article>";
      }).join("");

      components.forEach(function (component) {
        document.getElementById("select-" + component.id).addEventListener("change", function (event) {
          selected[component.id] = Number(event.target.value);
          updateSummary();
        });
      });
    }

    function getSelected(id) {
      const component = components.find(function (item) { return item.id === id; });
      return component.options[selected[id]];
    }

    function updateSummary() {
      let total = 0;
      let estimatedWatts = 100;
      const summaryList = document.getElementById("summaryList");
      summaryList.innerHTML = components.map(function (component) {
        const option = component.options[selected[component.id]];
        total += option.price;
        if (component.id === "cpu" || component.id === "gpu") estimatedWatts += option.watts || 0;
        document.getElementById("price-" + component.id).innerHTML = money.format(option.price) + "<small>referencial</small>";
        return "<li><span>" + component.label + "</span><span>" + money.format(option.price) + "</span></li>";
      }).join("");

      document.getElementById("total").textContent = money.format(total);
      const budget = Math.max(0, Number(document.getElementById("budget").value) || 0);
      const percent = budget ? Math.min((total / budget) * 100, 100) : 0;
      const fill = document.getElementById("meterFill");
      fill.style.width = percent + "%";
      fill.style.background = total > budget ? "var(--danger)" : "var(--accent)";
      document.querySelector(".meter").setAttribute("aria-valuenow", Math.round(percent));
      document.getElementById("budgetStatus").textContent = budget
        ? (total > budget ? "Te pasas por " + money.format(total - budget) : "Te quedan " + money.format(budget - total))
        : "Agrega un presupuesto para compararlo con tu build.";

      const cpu = getSelected("cpu");
      const motherboard = getSelected("motherboard");
      const ram = getSelected("ram");
      const gpu = getSelected("gpu");
      const psu = getSelected("psu");
      const selectedCase = getSelected("case");
      const issues = [];
      if (cpu.socket !== motherboard.socket) issues.push("El procesador y la tarjeta madre usan sockets distintos.");
      if (ram.ram !== motherboard.ram) issues.push("El tipo de memoria RAM no coincide con la tarjeta madre.");
      if (gpu.length > selectedCase.length) issues.push("La tarjeta gráfica puede ser demasiado larga para el gabinete.");
      if (!selectedCase.formFactors.includes(motherboard.formFactor)) {
        issues.push("El formato de la tarjeta madre no cabe en el gabinete seleccionado.");
      }
      if (psu.watts < estimatedWatts * 1.25) issues.push("La fuente podría quedarse corta; considera más potencia.");
      const alerts = document.getElementById("alerts");
      alerts.innerHTML = issues.length
        ? issues.map(function (issue) { return '<div class="alert error">⚠ ' + issue + "</div>"; }).join("")
        : '<div class="alert good">✓ No se detectaron conflictos básicos de compatibilidad.</div>';
    }

    renderParts();
    updateSummary();

    document.getElementById("budget").addEventListener("input", updateSummary);
    document.getElementById("reset").addEventListener("click", function () {
      components.forEach(function (component) {
        selected[component.id] = 0;
        document.getElementById("select-" + component.id).value = "0";
      });
      document.getElementById("budget").value = "30000";
      updateSummary();
    });
