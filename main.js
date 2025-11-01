const startGame = async _ => {
	document.querySelector('.control-buttons span').addEventListener('click', e => {
		// Prompt window to ask user for his name
		const yourName = prompt('What\'s your name');
		
		// Set the name according to user input
		document.querySelector('.name span').textContent = yourName ? yourName : 'Unknown';
		
		// Remove splash screen
		e.target.parentElement.remove();
	});
	
	const blocksContainer = document.querySelector('.memory-game-blocks');
	
	const res = await fetch('images.json');
	if (res.ok) {
		const checkMatchedBlocks = (firstBlock, secondBlock) => {
			setTimeout(_ => {
					firstBlock.classList.remove('is-flipped');
					secondBlock.classList.remove('is-flipped');
			}, duration);
			
			if (firstBlock.dataset.block === secondBlock.dataset.block) {
				document.querySelector('#success').play();
				firstBlock.classList.add('has-match');
				secondBlock.classList.add('has-match');		
				
				firstBlock.classList.add('no-clicking');
				secondBlock.classList.add('no-clicking');
			} else {
				document.querySelector('#fail').play();
				document.querySelector('.tries span').textContent++;
			}
		}
		
		const stopClicking = _ => {
			blocksContainer.classList.add('no-clicking');
			
			setTimeout(_ => blocksContainer.classList.remove('no-clicking'), duration);
		}
		
		const flipBlock = block => {
			block.classList.add('is-flipped');
			
			let flippedBlocks = blocks.filter(block => block.classList.contains('is-flipped'));
			
			if (flippedBlocks.length === 2) {
				stopClicking();
				checkMatchedBlocks(flippedBlocks[0], flippedBlocks[1]);
			}
		}

		const images = await res.json();
		
		// Create game blocks
		for (const image of Object.entries(images)) {
			const name = image[1];
			for (let i = 0; i < 2; i++) {
				const block = document.createElement('div');
				block.className = 'game-block';
				block.dataset.block = image[0];
				
				// Add click event
				block.addEventListener('click', _ => flipBlock(block));
				
				const front = document.createElement('div');
				front.className = 'face';
				front.classList.add('front');
				block.appendChild(front);
				
				const back = document.createElement('div');
				back.className = 'face';
				back.classList.add('back');
				
				const img = document.createElement('img');
				img.src = image[1];
				img.alt = name;
				back.appendChild(img);
				block.appendChild(back);
				
				blocksContainer.appendChild(block);
			}
		}
		
		// Effect duration
		const duration = 1000;

		// Create an array from game blocks
		const blocks = [...blocksContainer.children];
		
		// Create range of keys
		const orderRange = [...Array(blocks.length).keys()];
		
		const shuffle = array => {
			// Declaring variables
			let current = array.length, temp;
			
			while (current > 0) {
				// Get random number;
				const random = Math.floor(Math.random() * current);
				
				// Decrease length by one
				current--;
				
				// Save the current element in search
				temp = array[current];
				
				// Current element = random element
				array[current] = array[random];
				
				// Random element = temp element
				array[random] = temp;
			}
		}
		
		shuffle(orderRange);

		// Add order css property to game blocks
		blocks.forEach((block, index) => block.style.order = orderRange[index]);
	} else throw new Error('Fetching failed');
}

startGame();