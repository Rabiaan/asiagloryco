// --- 1. PRODUCT DATA ---
const PRODUCTS = [
    { id: 1, name: "Rohu", subtitle: "Rohu Fish", capacity: "Varies by Size", temp: "0°C to -24°C", color: "pink-500", imageUrl: "images/Rohu.jpeg", description: "Fresh Rohu fish available in all sizes ( 1up, 2up, 8/10, 15/20 ) ideal for wholesale and retail supply Known for its rich taste and high protein, Rohu is a popular freshwater fish choice.We ensure quality, freshness, and competitive prices for every order.", variations: ["1up", "2up", "8/10", "15/20"], details: [["Type", "Marine Fish"], ["Storage", "Cold Storage Required"], ["Origin", "Coastal Regions"], ["Packaging", "Vacuum-Sealed"]]},
    { id: 2, name: "Sulomon", subtitle: "Sulomon Fish", capacity: "Standard", temp: "0°C to -24°C", color: "blue-600", imageUrl: "images/pangash.jpg", description: "The Sulomon fish is a common name for several species of freshwater catfish from Southeast Asia, primarily Basa fish and Striped Catfish, known for their importance in global aquaculture. It is highly valued for its mild, white, and versatile flesh which is widely consumed in the form of frozen fillets and is a cost-effective source of lean protein. Due to its hardiness and fast growth, Pangash is extensively farmed, though consumers are often advised to look for sustainable certifications.We have All size(1up, 2up, 8/10, 15/20 ,Stick).",variations: ["1up", "2up", "8/10", "15/20", ], details: [["Type", "Marine Fish"], ["Storage", "Cold Storage Required"], ["Origin", "Coastal Regions"], ["Packaging", "Vacuum-Sealed"]]},
    { id: 3, name: "Mirgal", subtitle: "Mrigal Fish", capacity: "Standard", temp: "0°C to -24°C", color: "lime-500", imageUrl: "images/Mrigel.jpg", description: "Mrigal  fish, available in block or whole formv available in all size also in cutting.", variations: ["BLK", "Standard"], details: [["Type", "Small Fish"], ["Storage", "Cold Storage Required"], ["Origin", "South Asia"], ["Packaging", "Vacuum-Sealed or Block Frozen"]]},
    { id: 4, name: "Boal", subtitle: "Boal Fish", capacity: "Varies by Size", temp: "0°C to -24°C", color: "red-500", imageUrl: "images/boal.jpg", description: "Boal fish, perfect for hearty meals available in all size also in cutting.", variations: ["1up", "2up", "3up", "15/20"], details: [["Type", "Freshwater Fish"], ["Storage", "Cold Storage Required"], ["Origin", "South Asia"], ["Packaging", "Vacuum-Sealed"]]},
    { id: 5, name: "Puti", subtitle: "Seafood", capacity: "Standard", temp: "0°C to -24°C", color: "amber-500", imageUrl: "images/puti.jpeg", description: "Puti in block form, perfect for bulk seafood storage  available in all size also in cutting..", variations: ["2up, 3up, 4up"], details: [["Type", "Seafood"], ["Storage", "Cold Storage Required"], ["Origin", "Coastal Regions"], ["Packaging", "Block Frozen"]]},
    { id: 6, name: "Koral", subtitle: "Koral Fish", capacity: "Varies by Size", temp: "0°C to -24°C", color: "cyan-600", imageUrl: "images/koral.jpeg", description: "Koral fish, great for various culinary applications available in all size also in cutting.", variations: ["1up", "2up", "15/20", "Standard"], details: [["Type", "Freshwater Fish"], ["Storage", "Cold Storage Required"], ["Origin", "South Asia"], ["Packaging", "Vacuum-Sealed"]]},
    { id: 7, name: "Keski", subtitle: "Kiski Fish", capacity: "Standard", temp: "0°C to -24°C", color: "green-600", imageUrl: "images/keski.jpeg", description: "Kiski fish in block form, ideal for bulk storagebPom.", variations: ["BLK"], details: [["Type", "Small Fish"], ["Storage", "Cold Storage Required"], ["Origin", "South Asia"], ["Packaging", "Block Frozen"]]},
    { id: 8, name: "Tilapia-Medium", subtitle: "Tilapia Fish", capacity: "Standard", temp: "0°C to -24°C", color: "yellow-600", imageUrl: "images/Tilapia-Medium.jpg", description: "Tilapia Fish, available in standard and variant forms avlibale in all size also in cutting.", variations: ["Standard", "K Chring"], details: [["Type", "Seafood"], ["Storage", "Cold Storage Required"], ["Origin", "Coastal Regions"], ["Packaging", "Vacuum-Sealed"]]},
    { id: 9, name: "B/Pom", subtitle: "B/Pom Fish", capacity: "Standard", temp: "0°C to -24°C", color: "yellow-800", imageUrl: "images/bPom.jpeg", description: "B/Pom fish, small and flavorful avlibale in all size also in cutting.", variations: ["Standard", "B/Pom"], details: [["Type", "Small Fish"], ["Storage", "Cold Storage or Ambient"], ["Origin", "South Asia"], ["Packaging", "Vacuum-Sealed or Sealed Bags"]]},
    { id: 10, name: "Sadia Chicken", subtitle: "Chicken", capacity: "Standard", temp: "0°C to -24°C", color: "green-800", imageUrl: "images/sadia.jpg", description: "Sadia Chicken Griller is your go-to choice for a delicious and nutritious meal. Carefully raised and fed, each chicken is cleaned and promptly frozen to lock in essential nutrients, vitamins, and freshness. This versatile product can be roasted, grilled, or stuffed, and pairs perfectly with your favorite traditional marinades.Also avlibale in all size.",variations:["1200gm", " 1100gm","To", "300gm"], details: [["1500", " 1400","To", "600"], ["Storage", "Cold Storage Required"], ["Origin", "South Asia"], ["Packaging", "Vacuum-Sealed"]]},
    { id: 11, name: "Qualiko", subtitle: "Chicken", capacity: "Standard", temp: "0°C to -24°C", color: "red-900", imageUrl: "images/download.jfif", description: "A whole chicken represents a universal option for a range of tasty home meals. It's juicy meat and natural flavor make it a perfect option for a family dinner or a holiday gathering. ",variations:["1200gm", " 1100gm","To", "300gm"], details: [["Type", "Dried Fish"], ["Storage", "Ambient"], ["Origin", "South Asia"], ["Packaging", "Sealed Bags"]]},
    { id: 12, name: "Allana", subtitle: " Beef Meat", capacity: "Standard", temp: "0°C to -24°C", color: "yellow-900", imageUrl: "images/allana.jpeg", description: "Exports of Indian BUFFALO meat has been rapidly growing; the meat is lean, nutritious and has been tested to contain 40% less cholesterol, 55% less calories, 10% more proteins, minerals, and vitamins than beef.Also avlibale in cutting",variations:[ "Bobby veal","Rumpstake","Forequarter"], details: [["Type", "Dried Fish"], ["Storage", "Ambient"], ["Origin", "South Asia"], ["Packaging", "Sealed Bags"]]},
    { id: 13, name: "Rohu Stick", subtitle: "Rohu Stick", capacity: "Varies by Size", temp: "0°C to 4°C", color: "pink-500", imageUrl: "images/Rohu Stick.jpeg", description: "Fresh Rohu fish available in all sizes ( 1up, 2up, 8/10, 15/20 ) ideal for wholesale and retail supply Known for its rich taste and high protein, Rohu is a popular freshwater fish choice.We ensure quality, freshness, and competitive prices for every order.", variations: ["STICKS ", ], details: [["Type", "Marine Fish"], ["Storage", "Cold Storage Required"], ["Origin", "Coastal Regions"], ["Packaging", "Vacuum-Sealed"]]},
    { id: 14, name: "Pangush", subtitle: "Pangush steak", capacity: "Standard", temp: "0°C to 4°C", color: "blue-600", imageUrl: "images/pangash Steak.jpeg", description: "The Pangush fish is a common name for several species of freshwater catfish from Southeast Asia, primarily Basa fish and Striped Catfish, known for their importance in global aquaculture. It is highly valued for its mild, white, and versatile flesh which is widely consumed in the form of frozen fillets and is a cost-effective source of lean protein. Due to its hardiness and fast growth, Pangush is extensively farmed, though consumers are often advised to look for sustainable certifications.We have All size(1up, 2up, 8/10, 15/20 ,Stick).", details: [["Type", "Marine Fish"], ["Storage", "Cold Storage Required"], ["Origin", "Coastal Regions"], ["Packaging", "Vacuum-Sealed"]]},
    { id: 15, name: "Batashi", subtitle: "Small Fish", capacity: "Standard", temp: "0°C to 4°C", color: "lime-500", imageUrl: "images/Batashi-Maach.jpg", description: "Batashi fish, available in block or whole form.", variations: ["BLK", "Standard"], details: [["Type", "Small Fish"], ["Storage", "Cold Storage Required"], ["Origin", "South Asia"], ["Packaging", "Vacuum-Sealed or Block Frozen"]]},
    { id: 14, name: "Boal", subtitle: "Freshwater Fish", capacity: "Varies by Size", temp: "0°C to 4°C", color: "red-500", imageUrl: "images/boal.jpg", description: ".", variations: ["1up", "2up", "3up", "15/20"], details: [["Type", "Freshwater Fish"], ["Storage", "Cold Storage Required"], ["Origin", "South Asia"], ["Packaging", "Vacuum-Sealed"]]},

];

// --- 2. DYNAMIC RENDERING FUNCTIONS ---

// Renders the list of products on the main page
function renderProductList() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = ''; // Clear existing content
    
    PRODUCTS.forEach((product, index) => {
        const delay = (index % 4) * 100 + 200; // Staggered delay for grid view
        
        // Include variations in the product card if they exist
        const variationsHtml = product.variations ? `
        <p class="flex justify-between text-sm text-gray-600">
            Variations: <span class="font-semibold text-gray-800">${product.variations.join(', ')}</span>
        </p>
        x` : '';

        const cardHtml = `
            <div 
                class="product-card bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 p-6 cursor-pointer animate-entrance delay-${delay}"
                onclick="showPage('product-detail-page', ${product.id})"
            >
                <div class="flex items-center justify-center h-40 mb-4 bg-gray-50 rounded-lg overflow-hidden">
                    <img 
                        src="${product.imageUrl}" 
                        alt="${product.name}" 
                        class="w-full h-full object-cover transition duration-500 hover:scale-105"
                        onerror="this.onerror=null;this.src='https://placehold.co/400x200/cccccc/333333?text=Product';"
                    >
                </div>
                <h4 class="text-xl font-bold text-gray-900 mb-1">${product.name}</h4>
                <p class="text-sm text-${product.color} font-medium mb-3">${product.subtitle}</p>
                <div class="space-y-1 text-sm text-gray-700">
                    <p class="flex justify-between">Capacity: <span class="font-semibold text-gray-800">${product.capacity}</span></p>
                    <p class="flex justify-between">Temp/Rating: <span class="font-semibold text-gray-800">${product.temp}</span></p>
                    ${variationsHtml}
                </div>
                <button class="mt-4 w-full py-2 bg-blue-100 text-blue-700 font-semibold rounded-lg hover:bg-blue-200 transition duration-300">
                    View Details
                </button>
            </div>
        `;
        grid.innerHTML += cardHtml;
    });
}

// Renders the detail page for a specific product
function renderProductDetail(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    const detailContent = document.getElementById('detail-content');
    
    if (!product || !detailContent) return;

    document.getElementById('pageTitle').innerText = `${product.name} | ASIA GLORY COMAPNY LLC`;
    
    // Build Specifications Table HTML
    const specsTableHtml = product.details.map((detail, index) => `
        <tr class="hover:bg-blue-50 transition duration-150">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 w-1/3">${detail[0]}</td>
            <td class="px-6 py-4 whitespace-normal text-sm text-gray-700">${detail[1]}</td>
        </tr>
    `).join('');

    // Include variations in the details page if they exist
    const variationsHtml = product.variations ? `
        <li class="flex items-center">
            <svg class="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            Variations: <span class="font-medium ml-1 text-blue-700">${product.variations.join(', ')}</span>
        </li>
    ` : '';

    // Build the main detail HTML structure
    const html = `
        <!-- Breadcrumbs -->
        <nav class="mb-6 text-sm text-gray-500 animate-entrance">
            <span onclick="showPage('product-listing-page', null)" class="hover:text-blue-600 transition duration-300 cursor-pointer">Products</span> / 
            <span class="font-medium">${product.name} ${product.subtitle}</span>
        </nav>

        <!-- Product Overview (Image and Main Details) -->
        <div class="lg:grid lg:grid-cols-2 lg:gap-12 xl:gap-16">
            
            <!-- Product Image -->
            <div class="mb-8 lg:mb-0 animate-entrance delay-200">
                <img 
                    src="${product.imageUrl}" 
                    alt="${product.name} Industrial Cold Storage Unit" 
                    class="w-full h-auto rounded-xl object-cover shadow-xl transition duration-500 hover:shadow-2xl hover:scale-[1.01]"
                    onerror="this.onerror=null;this.src='https://placehold.co/800x600/60a5fa/ffffff?text=Image+Unavailable';"
                >
            </div>

            <!-- Product Details -->
            <div class="animate-entrance delay-400">
                <h2 class="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-3 leading-tight">${product.name}</h2>
                <p class="text-xl text-blue-600 font-semibold mb-6">${product.subtitle}</p>
                
                <p class="text-gray-600 mb-8">
                    ${product.description}
                </p>

                <!-- Key Features List -->
                <ul class="space-y-3 mb-8 text-gray-700">
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                        Temperature Range: <span class="font-medium ml-1 text-blue-700">${product.temp}</span>
                    </li>
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                        Capacity: <span class="font-medium ml-1 text-blue-700">${product.capacity}</span>
                    </li>
                    ${variationsHtml}
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                        Monitoring: <span class="font-medium ml-1 text-blue-700">24/7 Remote IoT Telemetry</span>
                    </li>
                </ul>

            </div>
        </div>
        
        <!-- Full Specifications Table -->
        <section id="specifications" class="mt-16 pt-8 border-t border-gray-200 animate-entrance delay-600">
            <h3 class="text-3xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">Technical Specifications</h3>
            
            <div class="overflow-x-auto rounded-lg shadow-inner">
                <table class="min-w-full divide-y divide-gray-200">
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${specsTableHtml}
                    </tbody>
                </table>
            </div>
        </section>
        
        <!-- Related Products -->
        <section class="mt-16 pt-8 border-t border-gray-200 animate-entrance delay-800">
            <h3 class="text-3xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">Related Solutions</h3>
            <!-- Related products logic can be added here, filtering 3 other products dynamically -->
            <p class="text-gray-600">Consider these complementary systems to complete your cold chain infrastructure.</p>
        </section>
    `;
    
    detailContent.innerHTML = html;
}

// --- 3. PAGE AND MODAL CONTROL ---

// Function to handle switching between pages
function showPage(pageId, productId) {
    // Hide all pages
    document.querySelectorAll('.page-content').forEach(page => {
        page.style.display = 'none';
    });
    
    // Show the requested page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'block';
        currentPage = pageId;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Load specific content if needed
        if (pageId === 'product-listing-page') {
            document.getElementById('pageTitle').innerText = 'ASIA GLORY COMAPNY LLC';
            renderProductList();
        } else if (pageId === 'product-detail-page' && productId) {
            renderProductDetail(productId);
        }
    }
}

// Function to display the custom message modal (replaces alert())
function showMessage(title, text) {
    const modal = document.getElementById('messageModal');
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalText').innerText = text;

    if (modal) {
        modal.classList.remove('pointer-events-none');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modal.querySelector('div').classList.remove('scale-95');
        }, 10);
    }
}

// Function to hide the custom message modal
function hideModal() {
    const modal = document.getElementById('messageModal');
    if (modal) {
        modal.classList.add('opacity-0');
        modal.querySelector('div').classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('pointer-events-none');
        }, 300);
    }
}

// --- 4. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    // Start on the product listing page
    showPage('product-listing-page', null);
});