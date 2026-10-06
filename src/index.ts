//Don't remove this
interface Data {
  continent: string[];
  ident: string[];
  iso_country: string[];
  iso_region: string[];
  latitude_deg: number[];
  longitude_deg: number[];
  name: string[];
  type: string[];
}

const data: Data = loadJSON("../DO_NOT_TOUCH/data.json") as Data; //Don't delete this line. All your data is here. It does take a few seconds for Replit to load the data because it's so large.


//////////////////////////////////////////////// no touchy ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
interface IDynamicArray <T>{
  push_back(arg:T):void;
  pop():T | null;
  insert(element:T, index:number):void;  
}

/**This class is a dynamic array with built in functions similar to the array methods in javascript
 * @property - array: The array that stores all the values
 * @property - n: The amount of values stored in the array
 * @property - size: the size of the array
 */
class DynamicArray<T> implements IDynamicArray<T>{
  
  constructor(public size: number = 16, public array = new Array(size), public n:number = 0){
    this.array = new Array(size);
  }

  /**
   * Increases the size of the array by double
   *  O(1) amertized
   */ 
  private increaseSize():void{
    let newArray = new Array(this.size*2);
    
    for(let i = 0;i<this.size;i++){
      newArray[i] = this.array[i];
    }
    this.size *= 2;
    this.array = newArray;
  }
  
  /**
   * Decreases the size of array by half when the n reaches 1/4 of the array size
   * O(1) amertized
   */
  private decreaseSize():void{
    let newSize = this.size/2;
    let newArray = new Array(newSize);
    
    for(let i = 0;i<newSize;i++){
        newArray[i] = this.array[i];
    }
    this.size = newSize;
    this.array = newArray;
  }
  /**
   * Adds item to the top of the array
   * @param item - the item that is put into the top of the array
   * O(n) 
   */
  public push_back(item: T):void{
    if(this.n == this.array.length){
      this.increaseSize();
    }
    this.array[this.n++] = item;

  }
  /**
   * Removes the item from the top of the array
   * @returns - r: the value that was popped from the array 
   * O(n)
   */
  public pop(): T | null{
    if(this.n === this.size/4){
      this.decreaseSize();
    }
    this.n--;
    let r = this.array[this.n];
    delete this.array[this.n];

    return r;
  }
  /**
   * Removes a group of values from a certain area in the array
   * @param startIndex - starting index of the removed values
   * @param endIndex - ending index of the removed values
   * O(n)
   */
  public slice(startIndex: number, endIndex: number): DynamicArray<T>{
      let count = endIndex-startIndex;
      let slicedArray = new DynamicArray(count);
      for(let i = 0; i < count; i++){
        slicedArray.push_back(this.array[startIndex+i]);
        
      }
      return slicedArray as DynamicArray<T>;
  }
  /**
   * Inserting an element into specific position in the dynamic array
   * @param element - the value that is going to be inserted into the array
   * @param index - the index where the value will be inserted
   * O(n)
   */
  public insert(element:T, index:number):void{
    if(this.n == this.array.length){
      this.increaseSize();
    }
    for(let i=this.n+1;i>index;i--){
        this.array[i] = this.array[i-1];
    }

    this.array[index] = element;
    this.n++;
  }
}

/**
 * A interface to store the different types of sorted arrays
 * @property - sortedArray: the array that is sorted by one of the information fields
 * @property - sortedIndex: the index within the original data where the element is
 */
interface SortedAirport{
  sortedArray: DynamicArray<any>, 
  sortedIndex: DynamicArray<number>
}
interface IAirportResult<T>{
  hide(): void;
  unHide(): void;
  updateInformation(infoIndex: number): void;
}
const RESULT_LIST = document.getElementById('Result') as HTMLDivElement;
/**
 * The information and elements needed to display a result in the reuslts list
 * @param information - stores all the information of an airport
 */
class AirportResult<T> implements IAirportResult<T>{
    protected nameElement: HTMLHeadingElement = document.createElement('h2');
    protected typeElement: HTMLParagraphElement = document.createElement('p');
    protected idElement: HTMLParagraphElement = document.createElement('p');
    protected countryElement: HTMLParagraphElement = document.createElement('p');
    protected continentElement: HTMLParagraphElement = document.createElement('p');
    protected regionElement: HTMLParagraphElement = document.createElement('p');
    protected latitudeElement: HTMLParagraphElement = document.createElement('p');
    protected longitudeElement: HTMLParagraphElement = document.createElement('p');
    protected infoContainer1: HTMLDivElement = document.createElement('div');
    protected infoContainer2: HTMLDivElement = document.createElement('div');
    protected titleContainer: HTMLDivElement = document.createElement('div');
    public buttonElement: HTMLButtonElement = document.createElement('button');
    public resultContainer: HTMLDivElement = document.createElement('div');
    public hidden: boolean = false;

  constructor(
    public information = {
      name: '', 
      id: '', 
      type: '', 
      country: '', 
      continent: '', 
      region: '',
      latitude: 0,
      longitude: 0,
      index: -1
    }
  )
  {
      this.resultContainer.setAttribute('class', 'single-airport');
      this.infoContainer1.setAttribute('class', 'airport-information');
      this.infoContainer2.setAttribute('class', 'airport-information');
      this.titleContainer.setAttribute('class', 'airport-title');
      this.buttonElement.setAttribute('class', 'airport-button');
      this.buttonElement.innerText = '+';
      this.buttonElement.addEventListener('click', () => addAirport(this.information.index));
      this.resultContainer.append(this.titleContainer);
      this.titleContainer.append(this.nameElement);
      this.titleContainer.append(this.buttonElement);
      this.infoContainer1.append(this.typeElement);
      this.infoContainer1.append(this.countryElement);
      this.infoContainer1.append(this.continentElement);
      this.infoContainer1.append(this.idElement);
      this.infoContainer2.append(this.regionElement);
      this.infoContainer2.append(this.latitudeElement);
      this.infoContainer2.append(this.longitudeElement);
      this.resultContainer.append(this.infoContainer1);
      this.resultContainer.append(this.infoContainer2);
      this.hide();
  }

  /**
   * Hides the airport from the results
   * O(1)
   */
  public hide(): void {
    this.resultContainer.style.display = 'none';
    this.hidden = true;
  }

  /**
   * Shows the airport in the results
   * O(1)
   */
  public unHide(): void {
    this.resultContainer.style.display = 'block';
    this.hidden = false;
  }
  /**
   * Updates all information fields for the airport that is displayed
   * @param infoIndexInOriginalData - index of where all the information is in the original data
   * O(1)
   */
  public updateInformation(infoIndexInOriginalData: number): void {
    this.information.name = data.name[infoIndexInOriginalData]!;
    this.information.id = data.ident[infoIndexInOriginalData]!;
    this.information.country = data.iso_country[infoIndexInOriginalData]!;
    this.information.continent = data.continent[infoIndexInOriginalData]!;
    this.information.longitude = data.longitude_deg[infoIndexInOriginalData]!;
    this.information.latitude = data.latitude_deg[infoIndexInOriginalData]!;
    this.information.region = data.iso_region[infoIndexInOriginalData]!;
    this.information.type = data.type[infoIndexInOriginalData]!;
    this.nameElement.innerText = "Name: " + this.information.name;
    this.idElement.innerText = "ID: " + this.information.id;
    this.countryElement.innerText = "Country: "+ this.information.country;
    this.regionElement.innerText = "Region: " + this.information.region;
    this.continentElement.innerText = "Continent: " + this.information.continent;
    this.longitudeElement.innerText = `Longitude: ${this.information.longitude}`;
    this.latitudeElement.innerText = `Latitude: ${this.information.latitude}`;
    this.typeElement.innerText = 'Type: ' + this.information.type;
    this.information.index = infoIndexInOriginalData;
  }
}

/**
 * A subclass of the class "AirportResult" taking in all this protected and public properties
 * Resizes the container to fit the in the search side bar
 */
class SavedAirportResult<T> extends AirportResult<T> {
  constructor(
    information = {
      name: '', 
      id: '', 
      type: '', 
      country: '', 
      continent: '', 
      region: '',
      latitude: 0,
      longitude: 0,
      index: -1
    }
  ){
    super(information);
    const newButton = document.createElement('button');
    newButton.addEventListener('click', () => removeAirport(this.information.index!));
    this.buttonElement.replaceWith(newButton);
    this.buttonElement = newButton;
    this.buttonElement.innerText = '-';
    this.buttonElement.style.width = '20px';
    this.buttonElement.style.height = '20px';
    this.buttonElement.style.fontSize = '10px';
    const newHeading = document.createElement('h6');
    this.nameElement.replaceWith(newHeading);
    this.nameElement = newHeading;
    this.infoContainer1.setAttribute('class', 'saved-airpot-information');
    this.infoContainer2.setAttribute('class', 'saved-airpot-information');
    document.getElementById('savedAirports')!.append(this.resultContainer);
  }
}


// index of the last airport of data
const NUM_AIRPORTS: number = data.ident.length -1;
const NUMBER_OF_AIPORTS_PER_PAGE = 10;

/**
 * sort by airport id;
 */
const ID_SORT:SortedAirport={
  sortedArray: new DynamicArray(NUM_AIRPORTS), 
  sortedIndex: new DynamicArray(NUM_AIRPORTS)
}

/**
 * sort by name id;
 */
const NAME_SORT:SortedAirport={
  sortedArray: new DynamicArray(NUM_AIRPORTS), 
  sortedIndex: new DynamicArray(NUM_AIRPORTS)
};

/**
 * sort by type id;
 */
const TYPE_SORT:SortedAirport={

  sortedArray: new DynamicArray(NUM_AIRPORTS), 
  sortedIndex: new DynamicArray(NUM_AIRPORTS)
}

/**
 * sort by country id;
 */
const COUNTRY_SORT:SortedAirport={

  sortedArray: new DynamicArray(NUM_AIRPORTS), 
  sortedIndex: new DynamicArray(NUM_AIRPORTS)
}

/**
 * sort by longitude id;
 */
const LONGITUDE_SORT:SortedAirport={

  sortedArray: new DynamicArray(NUM_AIRPORTS), 
  sortedIndex: new DynamicArray(NUM_AIRPORTS)
}

/**
 * sort by latitude id;
 */
const LATITUDE_SORT:SortedAirport={

  sortedArray: new DynamicArray(NUM_AIRPORTS), 
  sortedIndex: new DynamicArray(NUM_AIRPORTS)
}

/**
 * sort by continent  id;
 */
const CONTINENT_SORT:SortedAirport={

  sortedArray: new DynamicArray(NUM_AIRPORTS), 
  sortedIndex: new DynamicArray(NUM_AIRPORTS)
}

/**
 * sort by continent  id;
 */
const REGION_SORT:SortedAirport={
  sortedArray: new DynamicArray(NUM_AIRPORTS), 
  sortedIndex: new DynamicArray(NUM_AIRPORTS)
}

/**
 * list of sorted arrays of each type
 */
const SORT_TYPES = [
  ID_SORT, 
  COUNTRY_SORT, 
  NAME_SORT, 
  TYPE_SORT, 
  LONGITUDE_SORT, 
  LATITUDE_SORT, 
  CONTINENT_SORT, 
  REGION_SORT
];

/**
 * List of sorted types
 */
const SORT_TYPE_VALUES = [
  'id',
  'country',
  'name',
  'type',
  'longitude',
  'latitude',
  'continent',
  'region'
];

/**
 * List of all the types of data within the original data object
 */
const DATA_CATEGORIES = [
  data.ident,
  data.iso_country,
  data.name,
  data.type,
  data.longitude_deg,
  data.latitude_deg,
  data.continent,
  data.iso_region
];

const RESULT_ELEMENTS = new DynamicArray(NUMBER_OF_AIPORTS_PER_PAGE);
const SAVED_RESULTS = new DynamicArray(10);
const BONUS_3_CONTAINER = document.getElementById('bonus3Container') as HTMLDivElement;
const TRANSFER_RESULT = new AirportResult();


let results: DynamicArray<number> = new DynamicArray();
let numSavedResults = 0;

let page: number = 0;
let ascending: boolean = false;

/**
 * O(n)
 * sets up the sorted data for the program to use
 * fixes all the wrong data types within the id data
 * displays sorted airports on load 
 */
function initialize(){
  const mergeSortTime = document.getElementById('mergeSortTime');
  let referenceArray = new DynamicArray(NUM_AIRPORTS+1);
  
  for (let i = 0; i < SORT_TYPES.length; i++){
    SORT_TYPES[i]!.sortedIndex.n = NUM_AIRPORTS;
    SORT_TYPES[i]!.sortedArray.n = NUM_AIRPORTS;
    
    for(let j = 0; j < NUM_AIRPORTS+1; j++){
      SORT_TYPES[i]!.sortedIndex.array[j] = j;
      SORT_TYPES[i]!.sortedArray.array[j] = DATA_CATEGORIES[i]![j];
    }
  }

  for(let i=0;i<=NUM_AIRPORTS;i++){
    referenceArray.push_back(i);
  }
  
  results.array = SORT_TYPES[0]!.sortedIndex.array;
  let time1 = performance.now();

  for(let i = 0; i < SORT_TYPES.length; i++) mergeSortTable(referenceArray, SORT_TYPES[i]!.sortedIndex, i,0,NUM_AIRPORTS+1);
  mergeSortTime!.innerText = "Merge sort Time: " + String(performance.now()-time1) +'ms';
  for (let i = 0; i < SORT_TYPES.length; i++){
    for(let j = 0; j < NUM_AIRPORTS+1; j++){
      SORT_TYPES[i]!.sortedArray.array[j] = DATA_CATEGORIES[i]![SORT_TYPES[i]!.sortedIndex.array[j]];
    }
  }
  
  
  for(let i = 0; i < NUMBER_OF_AIPORTS_PER_PAGE; i++){
    RESULT_ELEMENTS.push_back(new AirportResult()); 
    RESULT_LIST.append(RESULT_ELEMENTS.array[i].resultContainer);
    SAVED_RESULTS.push_back(new SavedAirportResult());
  }  
  TRANSFER_RESULT.buttonElement.remove();
  BONUS_2_CONTAINER.append(TRANSFER_RESULT.resultContainer);
  BONUS_3_CONTAINER.style.display = 'flex';
  BONUS_3_CONTAINER.style.flexWrap = 'wrap';
  BONUS_3_CONTAINER.style.alignItems = 'center';
  BONUS_3_CONTAINER.style.gap = '8px';
  results.n = NUM_AIRPORTS+1;
  updateResults();
}

const TABULAR_SORT = document.getElementById('tabularSort') as HTMLSelectElement;
const TABULAR_SORT_TIME = document.getElementById('tabTime') as HTMLHeadingElement;
/**
 * O(1)
 * When tab type is changed. Change all its displayed data to its type
 */
TABULAR_SORT.addEventListener('change', ()=>{
  const searchInput = document.getElementById('searchAirport') as HTMLInputElement;
  if(searchInput!.value != ""){
    alert("You cannot use tabular sort while there is an input in the search input");
    return;
  }
  const t1 = performance.now();
  let dt = 0;
  
  results.n = NUM_AIRPORTS+1
  for(let i = 0; i < SORT_TYPES.length; i++){
    if (TABULAR_SORT.value == SORT_TYPE_VALUES[i]){
      results.array = SORT_TYPES[i]!.sortedIndex.array;
      dt =performance.now() - t1;
      updateResults();
      break;
    }
  }
  TABULAR_SORT_TIME.innerText = 'Time Taken: ' + dt + 'ms';
  
})
/** O(n log n)
 * Mergesort in place without creating new arrays, 
 * even though it sorts in place, still return the sorted array for convenience
 * 
 * @param reference a deep copy of the array to be sorted
 * @param array the array to be sorted (array of airport indices in ALL_AIRPORTS)
 * @param category the category to sort by, where 0 = id, 1 = name
 * @param start the starting index of the section  to sort
 * @param length the length of the section  to sort
 * @returns the sorted array
 */
function mergeSortTable<T>(
  reference: DynamicArray<T>,
  array: DynamicArray<T>,
  category: number,
  
  start: number = 0,
  length: number = array.n): DynamicArray<T> {
  
  if (length === 1) {
    let returns = new DynamicArray(2);
    returns.array[0] = start;
    returns.array[1] = 1;
    returns.n = 2;
    return returns as DynamicArray<T>;
  }

 
  let mid: number = Math.floor(length / 2);
  let left: DynamicArray<T> = mergeSortTable(reference, array, category,  start, mid);
  let right: DynamicArray<T> = mergeSortTable(reference, array, category,  start + mid, Math.ceil(length / 2));
  
  return mergeTable(reference, array, category,  left.array[0], left.array[1], right.array[0], right.array[1]);
}


/** O(n)
 * merge two sorted sections of the array by index
 * @param reference a deep copy of the array as a reference
 * @param array the array that is to be sorted
 * @param category the category to sort by (0 = id, 1 = name...)
 * @param left the starting index of the left array to combine
 * @param leftLength the length of the left array to combine
 * @param right the starting index of the right array to combine
 * @param rightLength the length of the right array to combine
 * @reteturn the starting index of the left array and the length of the two arrays combined
 * O(n)
 */
function mergeTable<T>(
  reference: DynamicArray<T>,
  array: DynamicArray<T>,
  category: number,
  left: number,
  leftLength: number,
  right: number,
  rightLength: number): DynamicArray<T> {
  const idDataCatergory = 0;
  const longitudeDataCategory = 4;
  const latitudeDataCatergory = 5;
  
  let i: number = 0;
  let j: number = 0;

  for (let x: number = 0; x < leftLength + rightLength; x++) {
    const leftAirportIndex: number = left + i;
    const rightAirportIndex: number = right + j;
    const indexToChange: number = left + x;
    
    let a = DATA_CATEGORIES[idDataCatergory]![reference.array[leftAirportIndex]];
    let b = DATA_CATEGORIES[idDataCatergory]![reference.array[rightAirportIndex]];
    let c = DATA_CATEGORIES[category]![reference.array[leftAirportIndex]];
    let d = DATA_CATEGORIES[category]![reference.array[rightAirportIndex]];
    const notNumberType = category != longitudeDataCategory && category != latitudeDataCatergory;
    
    if((notNumberType) && i<leftLength && j<rightLength){
      a = String(a) as string;
      b = String(b) as string;
      c = String(c) as string;
      d = String(d) as string;
      let aU = a.toUpperCase();
      let bU = b.toUpperCase();
      let cU = c.toUpperCase();
      let dU = d.toUpperCase();
      a = aU;
      b = bU;
      c = cU;
      d = dU;
    }

    
    
    if (i >= leftLength) {
      array.array[indexToChange] = reference.array[rightAirportIndex];
      j++;
    } 
    else if (j >= rightLength) { 
      array.array[indexToChange] = reference.array[leftAirportIndex];
      i++;
    } 
    else if (c === d) {
     
      if (a! < b!) { 
        array.array[indexToChange] = reference.array[leftAirportIndex];
        i++;
      } else {
        array.array[indexToChange] = reference.array[rightAirportIndex];
        j++;
      }
      
    } 
    else if (c!<d!) {
     
      array.array[indexToChange] = reference.array[leftAirportIndex];
      i++;
    } 
    else {
      array.array[indexToChange] = reference.array[rightAirportIndex];
      j++;
    }
  }
  for (let k = left; k < left + leftLength + rightLength; k++) {
    reference.array[k] = array.array[k];
  }
  let returns = new DynamicArray(2);
  returns.array[0] = left;
  returns.array[1] = leftLength +rightLength;
  returns.n = 2;
  return returns as DynamicArray<T>;
}
/**
 * O(logn)
 * find the lower bound of the array for the input
 * @param s the string that we want to find the lower bound for
 * @param dataType the type of data that we are searching by
 * @returns the index of the lower bound
 */
function lowerBoundBinarySearch(s:any, dataType: SortedAirport, l:number, r:number):number{
  
  let res:number = -1;
  while(l<=r){
    let mid = Math.floor(l + (r-l)/2);
    if(dataType.sortedArray.array[mid] >= s ){
      res = mid;
      r = mid-1;
    }
    else{
      l = mid+1;
    }
  }
  return res;
}


/**
 * O(logn)
 * find the upper bound of the array for the input
 * @param s the string that we are trying to find the upper bound for
 * @param dataType the category of data we are find the upper bound index for
 * @returns upper bound index
 */
function upperBoundBinarySearch(s:any, dataType: SortedAirport,l:number, r:number):number{
  let res:number = -1;
  while(l<=r){
    let mid = Math.floor(l + (r-l)/2);
    if(dataType.sortedArray.array[mid] <= s){
      res = mid;
      l=mid+1;
    }
    else{
      r = mid-1;
    }
  }

  return res;
}


/**
 * O(logn)
 * Searches for an element within a sorted array
 * @param s the string that we are trying to find
 * @param dataType the category that we are searching in of the sorted array of that category
 * @returns return the index of the string otherwise return -1
 */
function binarySearch(target:any, dataType: SortedAirport): number{
    let left = 0;
    let right = NUM_AIRPORTS;
    

    while(left <= right){
      
      let mid = left + Math.floor((right - left) / 2);
      
      let midPoint = dataType.sortedArray.array[mid];
      // make it not cap sensitive
      if(typeof(target) === 'string'){
        target = target.toUpperCase();
        midPoint = String(midPoint) as string
        midPoint = midPoint.toUpperCase();
      }
      if(midPoint == target){
  
        return mid;
      }
      else if(midPoint > target){
        right = mid - 1;
      }
      else{
        left = mid +1;
        
      }
      
    }
    return -1;
}
const STARTING_PAGE: number = 0;
const SEARCH_BUTTON = document.getElementById('search') as HTMLButtonElement;
SEARCH_BUTTON.addEventListener('click', ()=> displayAirports());

/**
 * O(1)
 * Searches for airports based on their id, type, name, or country and displays them.
 */
function displayAirports():void{
  const searchInput = document.getElementById('searchAirport') as HTMLInputElement;
  const typeInput = document.getElementById('searchBy') as HTMLSelectElement;
  
  const searchTime = document.getElementById('searchTime') as HTMLHeadingElement;
  const typeInputValue = typeInput.value;
  
  const searchInputValue = searchInput.value;
  let idx = -1;
  for(let i = 0; i < SORT_TYPE_VALUES.length; i++){
    if(typeInputValue === SORT_TYPE_VALUES[i]){
      idx = i;
      break
    }
  }
  if (idx === -1)return;

  const sortingArray = SORT_TYPES[idx]!;
  const t0 = performance.now();
  let dt; 

  results = new DynamicArray<number>();
  
  
  if (typeInputValue === "id" || typeInputValue === "name"){
    const mid = binarySearch(searchInputValue, sortingArray);
    dt = performance.now() - t0;
    if (mid !== -1) results.push_back(sortingArray.sortedIndex.array[mid]);
    else alert('Invalid Input');
  }
  
  else if (typeInputValue === "country" || typeInputValue === "type") {
    const lower = lowerBoundBinarySearch(searchInputValue, sortingArray, 0, NUM_AIRPORTS);
    if (lower !== -1) {
      const upper = upperBoundBinarySearch(searchInputValue, sortingArray, lower, NUM_AIRPORTS);
      dt = performance.now() - t0;
      for (let i = lower; i <= upper; i++) {
        results.push_back(sortingArray.sortedIndex.array[i]);
      }
    }
    else{
      dt = performance.now() - t0;
      alert('Invalid Input');
    }
  }

  
  searchTime.innerText = "Time Taken: " + dt + 'ms';
  page = STARTING_PAGE;
  updateResults();
}

/**
 * O(1)
 * Update all the information fields for each result
 */
function updateResults(): void{
  
  PREVIOUS_PAGE_BUTTON.style.display = 'none';
  if(ascending){
  
    for(let i  = 0; i < NUMBER_OF_AIPORTS_PER_PAGE; i++){
      if(results.array[i+(NUMBER_OF_AIPORTS_PER_PAGE*page)] != null){
        RESULT_ELEMENTS.array[i].updateInformation(results.array[i+(NUMBER_OF_AIPORTS_PER_PAGE*page)]);
        RESULT_ELEMENTS.array[i].unHide();
        NEXT_PAGE_BUTTON.style.display = 'block';
      }
      else{
        RESULT_ELEMENTS.array[i].hide();
        NEXT_PAGE_BUTTON.style.display = 'none';
      } 

    }
  }
  else{
    
     for(let i = 0; i <NUMBER_OF_AIPORTS_PER_PAGE; i++){
      
      if(results.array[results.n-i-(NUMBER_OF_AIPORTS_PER_PAGE*page)-1] != null){
        RESULT_ELEMENTS.array[i].updateInformation(results.array[results.n-i-(NUMBER_OF_AIPORTS_PER_PAGE*page)-1]);
        RESULT_ELEMENTS.array[i].unHide();
        NEXT_PAGE_BUTTON.style.display = 'block';
      }
      else {
        RESULT_ELEMENTS.array[i].hide();
        NEXT_PAGE_BUTTON.style.display = 'none';
      }
    }
  }
  
}

const FLIP_BUTTON = document.getElementById('flip') as HTMLButtonElement;
FLIP_BUTTON.addEventListener('click', ()=>flipOrder());
/**
 * O(1)
 * Reverse the order that we are displaying the results in alphabetical and 
 */
function flipOrder(): void{
  page = STARTING_PAGE;
  ascending = !ascending;
  updateResults();
}

const NEXT_PAGE_BUTTON = document.getElementById('nextPage') as HTMLButtonElement;
const PREVIOUS_PAGE_BUTTON = document.getElementById('prevPage') as HTMLButtonElement;
NEXT_PAGE_BUTTON.addEventListener('click', ()=> nextPage());
PREVIOUS_PAGE_BUTTON.addEventListener('click', ()=>previousPage());
/**
 * O(1)
 * Take in the next 10 airports if it is available and update the results that is displayed
 */
function nextPage(): void{
  page++;
  updateResults();
  const lastPage = (page*NUMBER_OF_AIPORTS_PER_PAGE)+NUMBER_OF_AIPORTS_PER_PAGE >= results.n
  if(lastPage){
    NEXT_PAGE_BUTTON.style.display = 'none';
  }
  else NEXT_PAGE_BUTTON.style.display = 'block';
  PREVIOUS_PAGE_BUTTON.style.display = 'block';
  return
}

/**
 * O(1)
 * Take the 10 previous pages that is available and display the results
 */
function previousPage():void{
  page--;
  updateResults();
  if(page === 0){
    PREVIOUS_PAGE_BUTTON.style.display = 'none';
  }
  else PREVIOUS_PAGE_BUTTON.style.display = 'block';
  NEXT_PAGE_BUTTON.style.display = 'block';
  return;
}
const NUM_SAVED_RESULTS: number = 9;
/**
 * O(1)
 * Add an airport from the result lists to the greatCircleDistance saved airports
 * @param indexInOriginalData - index of where the data is, in the original data
 */
function addAirport(indexInOriginalData: number): void{
  if(data.type[indexInOriginalData] === 'closed'){
      alert('Not Allowed To Add Airports With Type "closed"');
      return;
  }
  const notValidInputs = numSavedResults === NUM_SAVED_RESULTS || (SAVED_RESULTS.array[0].information.type !== data.type[indexInOriginalData] && numSavedResults > 0)
  if(notValidInputs){
    alert('Cannot Add Airport Of Different Type');
    return;
  } 
  
  for(let i = 0; i < SAVED_RESULTS.n; i++){
    if(SAVED_RESULTS.array[i].information.index == indexInOriginalData){
      alert('Airport Is Already Added');
      return;
    }
  }
  SAVED_RESULTS.array[numSavedResults].updateInformation(indexInOriginalData);
  SAVED_RESULTS.array[numSavedResults].unHide();
  numSavedResults++;
  return;
}
/**
 * O(1)
 * Remove an airport from the result lists to the greatCircleDistance saved airports
 * @param indexInOriginalData index of where the data is, in the original data
 *
 */
function removeAirport(indexInOriginalData: number){
  for(let i = 0; i < SAVED_RESULTS.n; i++){
    if(SAVED_RESULTS.array[i].information.index == indexInOriginalData){
      for(let j = i; j < SAVED_RESULTS.n; j++){
        if (j === SAVED_RESULTS.n-1 && SAVED_RESULTS.array[j].hidden !== true){
          SAVED_RESULTS.array[j].hide();
          break;
        }  
        if(SAVED_RESULTS.array[j].hidden == true){
          SAVED_RESULTS.array[j-1].hide();
          break;
        } 
        SAVED_RESULTS.array[j].updateInformation(SAVED_RESULTS.array[j+1].information.index);
      }
      numSavedResults--;
      break;
    }
  }
  return;
}

/**
 * O(1)
 * convert degrees to radians as the sin and cos functions in ts uses radians
 */
function toRad(n:number):number{
  return (n*Math.PI)/180;
}

/**
 * O(1)
 *  the haversine formula to calculate the DISPLACEMENT
 * @param index1 index of the starting location of the data array
 * @param index2 index of ending location of the data array
 * @returns DISPLACEMENT
 */
function haversine(index1:number, index2:number):number{
  // Earth's radius
  const r:number = 6371;
  const phi1 = toRad(Number(data.latitude_deg[index1]));  
  const phi2 = toRad(Number(data.latitude_deg[index2]));
  const lamda1 = toRad(Number(data.longitude_deg[index1]));
  const lamda2 = toRad(Number(data.longitude_deg[index2]));
  const phi = (phi2 - phi1)/2;
  const lamda = (lamda2 - lamda1)/2;
  const d = 2*r*Math.asin(Math.sqrt((Math.sin(phi)**2) + Math.cos(phi1)*Math.cos(phi2)*(Math.sin(lamda)**2)));
  return d;
}

const BONUS1BUTTON = document.getElementById('calculateDistandDisplacement') as HTMLButtonElement;
BONUS1BUTTON.addEventListener('click',()=>greatCircleDistance() );

/**
 * O(n)
 * gets the index of the inputs of the data array and only pushes it on the array if it is of the same type. 
 * It then calculates the DISPLACEMENT between the starting and ending points.
 * Then it for loops throughout every single point in the AIRPORTS_FOR_DISTANCE_CALCULATION using the haversine function to calculate each dispacement and sums it up in total
 */
function greatCircleDistance():void{
   
  const bonus1Time = document.getElementById('bonus1Time') as HTMLParagraphElement;

  const bonus1Res= document.getElementById('bonus1Res') as HTMLParagraphElement;
  const bonus1Input = document.getElementById('distance') as HTMLInputElement;
  
  const t0 = performance.now();
  const minimumRequiredAirports = 2;
  const maxAllowedAirports = 10;
  const airportsForDistanceCalculation = new DynamicArray();
  for(let i = 0; i< maxAllowedAirports; i++){
    if(SAVED_RESULTS.array[i].hidden === true) break;
    
    airportsForDistanceCalculation.push_back(SAVED_RESULTS.array[i].information.index);
     
  }

  const validNumberOfAirports = (Number(bonus1Input.value) === airportsForDistanceCalculation.n) && airportsForDistanceCalculation.n > minimumRequiredAirports;
  if(!validNumberOfAirports){
    alert("Minimum required airports not met or number of airports don't match");
    return;
  }
  const displacement:number = haversine(airportsForDistanceCalculation.array[0], airportsForDistanceCalculation.array[airportsForDistanceCalculation.n-1]);
  let distance:number = 0;

  for(let i =0;i<airportsForDistanceCalculation.n-1;i++){
    distance += haversine(airportsForDistanceCalculation.array[i],airportsForDistanceCalculation.array[i+1]);
  }
  const t1 = performance.now() - t0;
  bonus1Res.innerText = "Displacement: " + displacement + '\n' + "Distance: " + distance;
  bonus1Time.innerText = "Time: " + t1 + 'ms';
}


const TRANSFER_BUTTON = document.getElementById('transferSubmit') as HTMLButtonElement;
TRANSFER_BUTTON.addEventListener('click', ()=>transfer());
const BONUS_2_CONTAINER = document.getElementById('bonus2Container') as HTMLDivElement;


/**
 * O(n)
 * Find the index range of the type of the airport
 * For loop each index within the range and check for the smallest distance
 */
function transfer():void{
  const bonus2Time = document.getElementById('bonus2Time');
  const transferAirport:HTMLInputElement = document.getElementById('transfer') as HTMLInputElement;
  const indexInIDSort:number = binarySearch(transferAirport.value, ID_SORT);
  if(indexInIDSort === -1){
    TRANSFER_RESULT.hide();
    bonus2Time!.innerText = 'Time Taken: N/A';
    return;
  }
  const startingIdxInData : number= ID_SORT.sortedIndex.array[indexInIDSort];
  
  
  const t0 = performance.now();
  let airportType:string = data.type[startingIdxInData]!;
  const lower = lowerBoundBinarySearch(airportType,TYPE_SORT!,0,NUM_AIRPORTS);
  const upper = upperBoundBinarySearch(airportType,TYPE_SORT!, lower, NUM_AIRPORTS);
  
  let min:number = Infinity;
  let minIndexInOriginalData:number = lower;
  
  for(let i=lower;i<=upper;i++){
    let curr = Infinity;

    if(TYPE_SORT!.sortedIndex.array[i] != startingIdxInData){
      curr = haversine(startingIdxInData,TYPE_SORT!.sortedIndex.array[i]);
    }
    
    if(curr < min){
      min = curr;
      minIndexInOriginalData = TYPE_SORT!.sortedIndex.array[i];
    }
  }
  let newTime = performance.now()-t0;
  TRANSFER_RESULT.updateInformation(minIndexInOriginalData);
  TRANSFER_RESULT.unHide();
  bonus2Time!.innerText = 'Time Taken: '+ String(newTime)+'ms';
  return;
}  

const FIND_FASTEST_PATH_BUTTON = document.getElementById('findFastestPath') as HTMLButtonElement;
const PATH_SEARCH_BUTTON = document.getElementById('pathSearch') as HTMLButtonElement;
FIND_FASTEST_PATH_BUTTON.addEventListener('click', runAStarHop);
PATH_SEARCH_BUTTON.addEventListener('click', runFlightSimulator);
/**
 * List to store the route
 */
class ListNodeForHeap<T> {
  constructor(public value: T, public ref: ListNodeForHeap<T> | null) {}
}

interface IMinHeapForAStar<T> {
  insert(value: ListNodeForHeap<T>): void;
  extractMin(): ListNodeForHeap<T>;
}
/**
 * min heap priority queue used for A* search, ordering nodes by their f value.
 * @public heap - the dynamic array that stores the heap
 * @public array - make easier to access array
 */
class MinHeapForAStar<T> implements IMinHeapForAStar<T> {
  constructor(
    public heap:DynamicArray<ListNodeForHeap<T>> = new DynamicArray(),
    public array = heap.array
  ) {}
  /**
   * O(1)
   * update the array, so its easily accessible
   */
  private updateArray(){ this.array = this.heap.array; }
  /**
   * O(logn)
   * reorder the newest item added in the heap to make sure the top item is the smallest
   * @param index - the index where the item was added
   */
  private minHeapifyUp(index: number){
    while (index > 0 && this.heap.array[Math.floor((index - 1) / 2)].value.f > this.heap.array[index].value.f) 
    {
      const p = Math.floor((index - 1) / 2);
      const tmp = this.heap.array[index];
      this.heap.array[index] = this.heap.array[p];
      this.heap.array[p] = tmp;
      index = p;
    }
  }
  /**
   * O(1)
   * insert an item into the heap
   * @param value - the item trying to be inserted
   */
  public insert(value: ListNodeForHeap<T>) {
    this.heap.push_back(value);
    this.minHeapifyUp(this.heap.n - 1);
    this.updateArray();
  }
  /**
   * O(logn) 
   * after getting the top value, we want to also rearrage our binary tree so that every node except the first head no 
   * @returns - returns the smallest item in the heap  
   * */
  public extractMin(): ListNodeForHeap<T> {
    const r = this.heap.array[0];
    this.heap.array[0] = this.heap.array[this.heap.n - 1];
    this.heap.n--;
    let i = 0;
    while (true) {
      const L = i * 2 + 1;
      const R = i * 2 + 2;
      let s = i;
      if (L < this.heap.n && this.heap.array[L] && this.heap.array[L].value.f < this.heap.array[s].value.f) s = L;
      if (R < this.heap.n && this.heap.array[R] && this.heap.array[R].value.f < this.heap.array[s].value.f) s = R;
      if (s === i) break;
      const tmp = this.heap.array[i];
      this.heap.array[i] = this.heap.array[s];
      this.heap.array[s] = tmp;
      i = s;
    }
    this.updateArray();
    return r;
  }
}



interface AirportNode {
  index: number;
  g: number;  // km so far
  h: number;  // km heuristic
  f: number;  // g + h
  depth: number; // edges used
}

/** Edge in adjacency (neighbor) list */
class Edge {
  constructor(public to: number, public dist: number) {}
}

/** 
 * O(1)
 * Cruise speed from airport type */
function speedForType(t: string): number {
  if (t === "large_airport") return 800;
  if (t === "small_airport") return 230;
  if (t === "heliport") return 160;
  return 0;
}



/** O(n)
 * continue throughout the linked list to check if the node has occured within the path
 * */ 
function appearsInChain(node: ListNodeForHeap<AirportNode> | null, idx: number): boolean {
  let cur = node;
  while (cur !== null) {
    if (cur.value.index === idx) return true;
    cur = cur.ref;
  }
  return false;
}

/**
 * ChatGPT assisted in how to implement A* with the restrictions
 * O(N log N)
 * How the algo works: 
 * 1. Push the start airport into a min heap
 * 2. Repeatedly extract the node with the smallest f  from the heap
 * 3. If it’s not at the max depth, find all same-type neighbours 
 * 4. For each neighbour, skip if it already appears in the current chain or if the new g 
 * is not better than best g value at the same index and depth
 * 5. Otherwise update best g and push the neighbour into the heap
 * 6. if we reach the end at the exact depth, we return that node
 *  
 *  */
/** A* with hop limit: exactly `transfers` transfers (edges = transfers+1). Returns end node or null. */
function aStarHopLimitedByIdx(numTransfers:number, posStart:number, posEnd:number): ListNodeForHeap<AirportNode> | null {

  const idxStart = SORT_TYPES[0]!.sortedIndex.array[posStart];
  const idxEnd   = SORT_TYPES[0]!.sortedIndex.array[posEnd];
  const notSameType = data.type[idxEnd]!= data.type[idxStart]
  if(notSameType) return null;
  
  const type = data.type[idxStart]!;
  const speed = speedForType(type);
  if (speed === 0) return null;

  const edge = numTransfers + 1;
  // best total distance traveled [represents a depth][represents the best toal distance]
  const best_g: number[][] = [];

  for (let e = 0; e <= edge; e++) {
    best_g[e] = new Array(NUM_AIRPORTS + 1);
    for (let i = 0; i <= NUM_AIRPORTS; i++) best_g[e]![i] = Infinity; // Make the best G to be the worst possible distance, so it can be replaced by a better G value when found
  }

  const heap = new MinHeapForAStar<AirportNode>();               
  const h0 = haversine(idxStart, idxEnd);
  const startNode: AirportNode = { index: idxStart, g: 0, h: h0, f: h0, depth: 0 };
  const startListNode = new ListNodeForHeap<AirportNode>(startNode, null);
  best_g[0]![idxStart] = 0;
  heap.insert(startListNode);


  while (heap.heap.n > 0) {
    // get the best possible total distance currently from min heap
    const u = heap.extractMin(); 
    const ui = u.value.index;
    const ud = u.value.depth;

    if (u.value.g !==best_g[ud]![ui]) continue;
    if (ui === idxEnd && ud === edge) return u;
    if (ud === edge) continue;

    const nbrs = getNeighborsSameTypeAll(ui, type);

    if (ud === edge - 1) {
      const directDist = haversine(ui, idxEnd);
      if (directDist > 0) nbrs.push_back(new Edge(idxEnd, directDist));
    }

    // checks all neighbouring airport of the current node
    for (let k = 0; k < nbrs.n; k++) {
      const vIdx  = nbrs.array[k].to;
      const wDist = nbrs.array[k].dist;
      if (appearsInChain(u, vIdx)) continue;

      const vd = ud + 1;
      const g2 = u.value.g + wDist;
      if (g2 >= best_g[vd]![vIdx]!) continue;

      const h2 = haversine(vIdx, idxEnd);
      const v: AirportNode = { index: vIdx, g: g2, h: h2, f: g2 + h2, depth: vd };
      const vNode = new ListNodeForHeap<AirportNode>(v, u);
      best_g[vd]![vIdx] =g2;
      heap.insert(vNode);
    }
  }
  return null;
}


const HOP_RESULTS = new DynamicArray<AirportResult<any>>();
const HOP_ARROWS  = new DynamicArray<HTMLDivElement>();
/**
 * O(1)
 * Resets Bonus 3 Display
 */
function clearBonus3(): void {
  for (let i = 0; i < HOP_RESULTS.n; i++) HOP_RESULTS.array[i].hide();
  for (let i = 0; i < HOP_ARROWS.n; i++) HOP_ARROWS.array[i].style.display = 'none';
}

/**
 * O(n)
 * Intial creation of all of the cards that will displayed for bonus 3
*/
function ensureBonus3Nodes(requiredNodes: number): void {
  const frag = document.createDocumentFragment();
 
  while (HOP_RESULTS.n < requiredNodes) {
    if (HOP_RESULTS.n > 0) {
      const arrow = document.createElement('div');
      arrow.className = 'hop-arrow';
      arrow.textContent = '⬇';
      arrow.style.display = 'none';
      arrow.style.fontSize = '22px';
      arrow.style.userSelect = 'none';
      arrow.style.opacity = '0.75';
      arrow.style.margin = '0 6px';
      arrow.style.alignItems = 'center';
      arrow.style.justifyContent = 'center';
      arrow.style.alignSelf = 'center';
      frag.appendChild(arrow);
      HOP_ARROWS.push_back(arrow);
    }
    const card = new AirportResult();
    card.buttonElement.remove();
    card.hide();
    frag.appendChild(card.resultContainer);
    HOP_RESULTS.push_back(card);
  }
  BONUS_3_CONTAINER.appendChild(frag);
}

/**
 * O(n)
 * show all of the cards of the path
 * */
function renderBonus3(path: DynamicArray<any>): void {
  ensureBonus3Nodes(path.n);
  clearBonus3();
  for (let i = 0; i < path.n; i++) {
    HOP_RESULTS.array[i].updateInformation(path.array[i]);
    HOP_RESULTS.array[i].unHide();
    if (i < path.n - 1) HOP_ARROWS.array[i].style.display = 'block';
  }
}

/**O(n) 
 * reads inputs, enforces same-type, calls A*, and prints route, distance, time. */
function runAStarHop(): void {
  const startAirport = document.getElementById('startAirport') as HTMLInputElement;
  const endAirport = document.getElementById('endAirport') as HTMLInputElement;
  const pathLength = document.getElementById('pathLength') as HTMLInputElement;
  const bonus3Time = document.getElementById('bonus3Time');
  const transfers: number = Number(pathLength.value);
  const numTransfers:number = Number(pathLength.value);
  if(numTransfers >6 || numTransfers < 2) return;
  const posStart= binarySearch(startAirport.value, SORT_TYPES[0]!);
  const posEnd = binarySearch(endAirport.value, SORT_TYPES[0]!);
  const invalidPosition = (posStart === -1 || posEnd === -1);
  if (invalidPosition) return;

  const idxStart = ID_SORT.sortedIndex.array[posStart]!;
  const idxEnd   = ID_SORT.sortedIndex.array[posEnd]!;
  const SAMEAIRPORT = (idxStart === idxEnd);
  if(SAMEAIRPORT) return;
  const tStart = data.type[idxStart]!;
  const tEnd   = data.type[idxEnd]!;
  if (tStart !== tEnd) {
    return;
  }

  const speed = speedForType(tStart);
  if (speed === 0) {
    return;
  }

  const t0 = performance.now();
  const endNode = aStarHopLimitedByIdx(numTransfers, posStart, posEnd);
  if (endNode === null) {
    
    return;
  }

  // Reconstruct chain
  const pathIdx = new DynamicArray<number>();
  let cur: ListNodeForHeap<AirportNode> | null = endNode;
  while (cur !== null) {
    pathIdx.push_back(cur.value.index);
    cur = cur.ref;
  }
  // reverse
  for (let L = 0, R = pathIdx.n - 1; L < R; L++, R--) {
    const tmp = pathIdx.array[L];
    pathIdx.array[L] = pathIdx.array[R];
    pathIdx.array[R] = tmp;
  }
  renderBonus3(pathIdx);

  let totalDist = 0;
  for (let i = 0; i < pathIdx.n - 1; i++) {
    totalDist += haversine(pathIdx.array[i], pathIdx.array[i + 1]);
  }
  const totalTimeHr = totalDist / speed;

  const orderedIDs = new DynamicArray<string>(pathIdx.n);
  for (let i = 0; i < pathIdx.n; i++) orderedIDs.push_back(String(data.ident[pathIdx.array[i]]));

  
  const t2 = performance.now() - t0;
  bonus3Time!.innerText = "Time Taken: " + String(t2) + 'ms';
  let routeStr = '[';
  for (let i = 0; i < pathIdx.n; i++) {
    routeStr += String(data.ident[pathIdx.array[i]!]);
    if (i !== pathIdx.n - 1) routeStr += ', ';
  }
  routeStr += ']';

  const ms = performance.now() - t0;
  const out =
    `Route (ordered IDs): ${routeStr}\n` +
    `Total distance (km): ${totalDist}\n` +
    `Estimated time (hours): ${totalTimeHr}\n` +
    `Transfers: ${transfers}  Type: ${tStart}\n` +
    `Compute time (ms): ${ms.toFixed(2)}`;

  if (BONUS3_RES)  BONUS3_RES.textContent  = out;
  if (BONUS3_TIME) BONUS3_TIME.textContent = `Time: ${ms.toFixed(2)} ms`;
  
}
/**
 * O(n)
 * Obtains all airports that have the same airport type
 * @param currIdx - the index of the visited airport
 * @param type - the type of the visited airport
 * @returns - returns all neighbors obtained
 */
function getNeighborsSameTypeAll(currIdx: number, type: string): DynamicArray<Edge> {
  const res = new DynamicArray<Edge>();

  // TYPE_SORT is sorted by data.type, so we can grab the contiguous block of this type
  const lower = lowerBoundBinarySearch(type, TYPE_SORT, 0, NUM_AIRPORTS);
  if (lower === -1) return res;
  const upper = upperBoundBinarySearch(type, TYPE_SORT, lower, NUM_AIRPORTS);

  for (let p = lower; p <= upper; p++) {
    const J = TYPE_SORT.sortedIndex.array[p];
    if (J === currIdx) continue;
    const D = haversine(currIdx, J);
    if (D > 0) res.push_back(new Edge(J, D));
  }
  return res;
}

const BONUS3_RES  = document.getElementById('bonus3Res')  as HTMLElement | null;
const BONUS3_TIME = document.getElementById('bonus3Time') as HTMLElement | null;


const BONUS4_RES  = document.getElementById('bonus4Res')  as HTMLElement | null;
const BONUS4_TIME = document.getElementById('bonus4Time') as HTMLElement | null;
type PlaneKind = "large_plane" | "small_plane" | "helicopter";
type ModeKind  = "distance" | "time" | "cost";

/**
 * O(1)
 * Get the Plane Type's range, speed, and where it can land
 * CanLand was created from chatgpt
 */
function planeSpec(kind: PlaneKind): { speed: number; range: number; canLand: (t: string)=>boolean } {
  if (kind === "large_plane") {
    return {
      speed: 800,
      range: 14000,
      canLand: (t: string) => t === "large_airport",
    };
  } else if (kind === "small_plane") {
    return {
      speed: 230,
      range: 2500,
      canLand: (t: string) => t === "large_airport" || t === "small_airport",
    };
  } else { // helicopter
    return {
      speed: 160,
      range: 600,
      canLand: (t: string) =>
        t === "large_airport" || t === "small_airport" ||
        t === "heliport"
       
    };
  }
}


/** 
 * O(1)
 * Per-leg cost functions (continuous flight) 
 * */
function legCost(kind: PlaneKind, dKm: number): number {
  if (kind === "large_plane") return 800 * Math.log(15000 * (dKm + 100)) + 1700;
  else if (kind === "small_plane") return 0.38 * dKm + 150;
  else return 1500 * (Math.E ** (0.002 * dKm)) + 500;
}

/**
 * O(n)
 * Gets all possible airports that the plane can reach and land in
 * @param currIdx - index of where the airport is
 * @param kind - type of plane being used
 * @returns - all airports that the plane can reach and lan in
 */
function getNeighborsForPlane(currIdx: number, kind: PlaneKind): DynamicArray<Edge> {
  const spec = planeSpec(kind);
  const r = spec.range;
  const res = new DynamicArray<Edge>(64);
  if (r <= 0) return res;


  const phi  = Number(data.latitude_deg[currIdx]);
  const lam  = Number(data.longitude_deg[currIdx]);

  const kmPerLatitude = 111;
  const kmPerLongitude = 111;
  const dLat = r / kmPerLatitude;
  const phiLo = phi - dLat;
  const phiHi = phi + dLat;


  //compute a conservative longitude band (deg). 
  const phiClamped = Math.max(-89.999, Math.min(89.999, phi));
  const cosPhi = Math.cos((Math.PI / 180) * phiClamped);

  let dLon: number;
  if (cosPhi > 0.000001) {
    dLon = r / (kmPerLongitude * cosPhi);
  } else {
    dLon = 180;
  }

  const lo = lowerBoundBinarySearch(phiLo, LATITUDE_SORT, 0, NUM_AIRPORTS);
  if (lo === -1) return res;
  const hi = upperBoundBinarySearch(phiHi, LATITUDE_SORT, lo, NUM_AIRPORTS);


  for (let p = lo; p <= hi; p++) {
    const j = LATITUDE_SORT.sortedIndex.array[p];
    if (j === currIdx) continue;


    // quick longitude band check 
    const lamJ = Number(data.longitude_deg[j]);
    let dLam = Math.abs(lamJ - lam);
    if (dLam > 180) dLam = 360 - dLam; 
    if (dLam > dLon) continue;

    const t = data.type[j];
    if (!spec.canLand(t!)) continue;

    const d = haversine(currIdx, j);
    if (d <= 0 || d > r) continue;

    res.push_back(new Edge(j, d));
  }
  return res;
}

const TRANSFER_HR = 0.5;
const TRANSFER_$  = 30;

/**
 * O(n)
 * Get all the planes that can take off from the airport
 * @param airportType - the type of the airport
 * @returns - all the planes that can take off from the airport
 */
function allowedPlanesFrom(airportType: string): DynamicArray<PlaneKind> {
  const da = new DynamicArray<PlaneKind>(3);
  if (airportType === "large_airport") {
    da.push_back("large_plane");
    da.push_back("small_plane");
    da.push_back("helicopter");
  } else if (airportType === "small_airport") {
    da.push_back("small_plane");
    da.push_back("helicopter");
  } else if (airportType === "heliport") {
    da.push_back("helicopter");
  }
  return da;
}


// Local edge that tags which plane is used on that leg
type LegEdge = { to: number; dist: number; kind: PlaneKind };


/**
 * O(n)
 * Merges all the airports obtained from the getNeighborsForPlane for every plane type
 * @param currIdx - the current airport node index
 * @param goalIdx - the destination airport node index
 * @returns - returns all possible airports the airport can reach
 */
function getNeighborsMulti(currIdx: number, goalIdx: number): DynamicArray<LegEdge> {
  const out = new DynamicArray<LegEdge>(2000);
  
  const fromType = data.type[currIdx]!;
  const planes = allowedPlanesFrom(fromType);

  for (let p = 0; p < planes.n; p++) {
    const kind = planes.array[p]!;
    const spec = planeSpec(kind);


    // reuse range + landing constrained neighbor generator
    const list = getNeighborsForPlane(currIdx, kind);
    for (let k = 0; k < list.n; k++) {
      const e = list.array[k]!;
      out.push_back({ to: e.to, dist: e.dist, kind: kind });
    }


    // consider direct hop to goal with this plane if feasible
    const dGoal = haversine(currIdx, goalIdx);
    if (dGoal > 0 && dGoal <= spec.range && spec.canLand(data.type[goalIdx]!)) {
      out.push_back({ to: goalIdx, dist: dGoal, kind: kind });
    }
  }
  return out;
}


/**
 * O(1)
 * Admissible heuristic for multi-modal 
 */ 
function heuristicMulti(mode: ModeKind, fromIdx: number, goalIdx: number): number {
  const d = haversine(fromIdx, goalIdx);
  if (mode === "distance") return d;
  if (mode === "time") return d / 800; 
  return 0.38 * d; 
}


// Separate node type
interface FSNodeMM {
  index: number;
  g: number;        
  f: number;        
  distSum: number;  
  timeSum: number;  
  costSum: number;  
  hops: number;     
  prevPlane: PlaneKind | null; // plane used to reach THIS node
}


/**
 * ChatGPT assisted in how to implement A* with the restrictions
 * O(E log V) 
 *  * How the algo works: 
 * 1.Pushes on the first node that we are given from the user.
 * 2.Find all of it's neighbours and their best G values
 * 3.Adds all the neighbours into the heap
 * 5.Extract the smallest G value node
 * 6.Repeat the process until the end node is next smallest G value node
 * @param startIdx - index of the first airport
 * @param goalIdx - index of the ending airport
 * @param mode - type of search/filter the user chooses
 * @returns - returns the path that the algorithm found to get from the starting airport to the ending airport
 */
function aStarSegmentMulti(
  startIdx: number,
  goalIdx: number,
  mode: ModeKind
): ListNodeForHeap<FSNodeMM> | null {


  const heap = new MinHeapForAStar<FSNodeMM>();


  // bestG as DynamicArray<number>
  const bestG = new DynamicArray<number>(NUM_AIRPORTS + 1);
  for (let i = 0; i <= NUM_AIRPORTS; i++) {
    bestG.array[i] = Infinity;
  }
  bestG.n = NUM_AIRPORTS + 1;


  const h0 = heuristicMulti(mode, startIdx, goalIdx);
  const start: FSNodeMM = {
    index: startIdx, g: 0, f: h0,
    distSum: 0, timeSum: 0, costSum: 0, hops: 0,
    prevPlane: null
  };
  const startNode = new ListNodeForHeap<FSNodeMM>(start, null);
  bestG.array[startIdx] = 0;
  heap.insert(startNode);

  while (heap.heap.n > 0) {
    const u = heap.extractMin();
    const ui = u.value.index;


    if (u.value.g !== bestG.array[ui]) continue;
    if (ui === goalIdx) return u;


    const nbrs = getNeighborsMulti(ui, goalIdx);


    for (let k = 0; k < nbrs.n; k++) {
      const edge = nbrs.array[k] as LegEdge;
      const vIdx = edge.to;
      const dKm  = edge.dist;
      const kind = edge.kind;


      const spec = planeSpec(kind);
      const dtHr = dKm / spec.speed;
      const cLeg = legCost(kind, dKm);


      // per-leg transfer penalty (after first hop)
      const willHops = u.value.hops + 1;
      let addHr =  0;
      let add$ = 0;
      if (willHops > 1){
        addHr = TRANSFER_HR;
        add$ = TRANSFER_$;
      } 


      const distSum2 = u.value.distSum + dKm;
      const timeSum2 = u.value.timeSum + dtHr + addHr;
      const costSum2 = u.value.costSum + cLeg + add$;


      let g2: number;
      if (mode === "distance") g2 = u.value.g + dKm;
      else if (mode === "time") g2 = u.value.g + dtHr + addHr;
      else g2 = u.value.g + cLeg + add$;


      if (g2 >= bestG.array[vIdx]!) continue;


      const h2 = heuristicMulti(mode, vIdx, goalIdx);
      const v: FSNodeMM = {
        index: vIdx,
        g: g2,
        f: g2 + h2,
        distSum: distSum2,
        timeSum: timeSum2,
        costSum: costSum2,
        hops: willHops,
        prevPlane: kind
      };
      const vNode = new ListNodeForHeap<FSNodeMM>(v, u);
      bestG.array[vIdx] = g2;
      heap.insert(vNode);
    }
  }
  return null;
}


/**
 * Reconstruct indices + the plane used on each leg (DynamicArray only)
 * @param endNode - the end node of the list
*/
function reconstructPathWithPlanes(endNode: ListNodeForHeap<FSNodeMM>):
  { path: DynamicArray<number>, planes: DynamicArray<PlaneKind> } {


  const path = new DynamicArray<number>();
  const planesRev = new DynamicArray<PlaneKind>();
  let cur: ListNodeForHeap<FSNodeMM> | null = endNode;


  while (cur !== null) {
    path.push_back(cur.value.index);
    if (cur.value.prevPlane !== null) {
      planesRev.push_back(cur.value.prevPlane);
    }
    cur = cur.ref;
  }


  // reverse path
  for (let L = 0, R = path.n - 1; L < R; L++, R--) {
    const t = path.array[L]; path.array[L] = path.array[R]; path.array[R] = t;
  }


  // reverse planesRev into planes
  const planes = new DynamicArray<PlaneKind>(planesRev.n);
  for (let i = planesRev.n - 1; i >= 0; i--) {
    planes.push_back(planesRev.array[i]!);
  }


  return { path, planes };
}


/**
 * O(n^2)
 * Gets the user’s start, end, and up to two required transfer airports
 * makes sure validates there are no duplicates
 * then runs A* between each consecutive nodes using the selected type 
 * then merges all paths into a single route and displays it
 */
function runFlightSimulator(): void {
  const pathSearchBy = document.getElementById('pathSearchBy') as HTMLSelectElement;
  const pathSartingAirport = document.getElementById('pathAirport1') as HTMLInputElement
  const pathEndingAirport = document.getElementById('pathAirport2') as HTMLInputElement;
  const pathTransfer1 = document.getElementById('pathTransfer1') as HTMLInputElement;
  const pathTransfer2 = document.getElementById('pathTransfer2') as HTMLInputElement;
  const mode = pathSearchBy.value as ModeKind; // "distance" | "time" | "cost"
  const tStart = performance.now();
  buildBonus4Once();
  clearBonus4(); 
  const START_POS = binarySearch(pathSartingAirport.value, ID_SORT);
  const END_POS = binarySearch(pathEndingAirport.value, ID_SORT);
  if (START_POS === -1 || END_POS === -1) {
    alert("Start or end not found");
    if (BONUS4_TIME) BONUS4_TIME.textContent = "Time: 0.00 ms";
    if (BONUS4_RES)  BONUS4_RES.textContent  = "Start or end not found";
    return;
  }
  const requiredAirports = new DynamicArray(4);
  const startIdx = ID_SORT.sortedIndex.array[START_POS]!;
  const endIdx   = ID_SORT.sortedIndex.array[END_POS]!;
  requiredAirports.push_back(startIdx);
  let numReqTranfers = 0;
  let numPathsNeeded = 1;
  const TRANSFER_1_POS = binarySearch(pathTransfer1.value, ID_SORT);
  const TRANSFER_2_POS = binarySearch(pathTransfer2.value, ID_SORT);
  const TRANSFERS = [TRANSFER_1_POS,TRANSFER_2_POS];
  const MAX_TRANSFERS = 2;
  for(let i = 0; i< MAX_TRANSFERS; i++){
    if(TRANSFERS[i] !== -1){
      numReqTranfers++;
      requiredAirports.push_back(ID_SORT.sortedIndex.array[TRANSFERS[i]!]);
    }
  }
  
  requiredAirports.push_back(endIdx);

  numPathsNeeded+= numReqTranfers;
  
  let noDupes = true;
  for(let i = 0; i <= numPathsNeeded; i++){
    for(let j = i+1; j <= numPathsNeeded; j++){
      if(requiredAirports.array[i] === requiredAirports.array[j]){
        noDupes = false;
        break;
      }
    }
    if(!noDupes) break;
  }

  if (!noDupes) return alert('No duplicate airports allowed');
  
  let finalPath = new DynamicArray();
  let finalPathPlanes = new DynamicArray();
  let totalKm = 0;
  let totalHr = 0;
  let totalCost = 0;
  

  for(let i = 0; i < numPathsNeeded; i++){
    
    const endNode = aStarSegmentMulti(requiredAirports.array[i], requiredAirports.array[i+1], mode);
    
    
    if (!endNode) return alert("No feasible route under range/landing constraints.");

    const PR = reconstructPathWithPlanes(endNode);
    const PATH = PR.path;
    const PLANES = PR.planes;
    const STARTING_AIRPORT = 0;
    if(i <= 0){
      finalPath.push_back(PATH.array[STARTING_AIRPORT]);
      finalPathPlanes.push_back(PLANES.array[STARTING_AIRPORT]);
    }
    totalKm += endNode.value.distSum;
    totalHr += endNode.value.timeSum;
    totalCost += endNode.value.costSum;
    finalPath = mergeRoutes(finalPath, PATH)
    finalPathPlanes = mergeRoutes(finalPathPlanes, PLANES)
  }
 
  clearBonus4();          
  renderBonus4(finalPath);
  // build route string from DynamicArray
  let routeStr = "[";
  for (let i = 0; i < finalPath.n; i++) {
    const idStr = String(data.ident[finalPath.array[i]!]);
    routeStr += idStr;
    if (i !== finalPath.n - 1) routeStr += ", ";
  }
  routeStr += "]";


  // build plane list string from DynamicArray
  let planeStr = "[";
  for (let i = 0; i < finalPathPlanes.n; i++) {
    planeStr += finalPathPlanes.array[i]!;
    if (i !== finalPathPlanes.n - 1) planeStr += ", ";
  }
  planeStr += "]";

  const ms = performance.now() - tStart;
  let out =
    "Route (ordered IDs): " + routeStr + "\n" +
    "Per-leg planes: " + planeStr + "\n" +
    "Objective: " + mode + " Plane mode: multi-modal by leg\n" +
    "Total distance (km): " + String(totalKm) + "\n" +
    "Estimated time (hours): " + String(totalHr) + " (includes $30 & 0.5h per transfer)\n" +
    "Estimated cost ($): " + String(totalCost) + " (includes $30 per transfer)\n"



  if (BONUS4_TIME) BONUS4_TIME.textContent = "Time: " + ms.toFixed(2) + " ms";
  if (BONUS4_RES)  BONUS4_RES.textContent  = out;
}


/**
 * Merges the routes between transfers
 * @param startingRoute - an array of the starting route
 * @param endingRoute - an array of the route being added
 * @returns - returns the combined route
 */
function mergeRoutes<T>(startingRoute: DynamicArray<T>, endingRoute: DynamicArray<T>): DynamicArray<T>{
  const combinedRoute: DynamicArray<T> = new DynamicArray(startingRoute.n+endingRoute.n);
  for (let i = 0; i < combinedRoute.size-1; i++){
    if(i < startingRoute.n){
      combinedRoute.push_back(startingRoute.array[i]);
    }
    else{
      combinedRoute.push_back(endingRoute.array[i-startingRoute.n+1]);
    }
  }
  return combinedRoute;
}





let bonus4Container = document.getElementById('bonus4Container') as HTMLDivElement | null;


let bonus4UIBuilt = false;
const bonus4Results = new DynamicArray<AirportResult<any>>(); // dynamic
const BONUS4_ARROWS = new DynamicArray<HTMLDivElement>();  
/**
 * O(1)
 * Create the card that displays the airports
 */
function buildBonus4Once(): void {
  if (bonus4UIBuilt) return;

  // container
  bonus4Container = document.getElementById('bonus4Container') as HTMLDivElement | null;
  if (!bonus4Container) {
    bonus4Container = document.createElement('div');
    bonus4Container.id = 'bonus4Container';
    (BONUS4_RES?.parentElement ?? document.body).appendChild(bonus4Container);
  }
  bonus4Container.style.display = 'flex';
  bonus4Container.style.flexWrap = 'wrap';
  bonus4Container.style.alignItems = 'center';
  bonus4Container.style.gap = '8px';

  // no cards/arrows here; they’ll be created lazily
  bonus4UIBuilt = true;
}

/**O(n)
 *  clear the output for bonus 4
 *  */
function clearBonus4(): void {
  for (let i = 0; i < bonus4Results.n; i++) bonus4Results.array[i].hide();
  for (let i = 0; i < BONUS4_ARROWS.n; i++) BONUS4_ARROWS.array[i].style.display = 'none';
}
/**O(n)
 * display the card that contains the data for the airports in the path
 */
function renderBonus4(path: DynamicArray<any>): void {
  ensureBonus4Nodes(path.n);
  clearBonus4();
  for (let i = 0; i < path.n; i++) {
    bonus4Results.array[i].updateInformation(path.array[i]);
    bonus4Results.array[i].unHide();
    if (i < path.n - 1) BONUS4_ARROWS.array[i].style.display = 'block';
  }
}
/**
 * O(1)
 * Makes the container to store the nodes for bonus 4
 * made by chatgpt
 */
function ensureBonus4Container(): HTMLDivElement {
  if (!bonus4Container) {
    bonus4Container = document.createElement('div');
    bonus4Container.id = 'bonus4Container';
    (BONUS4_RES!.parentElement ?? document.body).appendChild(bonus4Container);
    bonus4Container.style.display = 'flex';
    bonus4Container.style.flexWrap = 'wrap';
    bonus4Container.style.alignItems = 'center';
    bonus4Container.style.gap = '8px';
  }
  return bonus4Container;
}
/**
 * O(1)
 * Creates the cards that is displayed in the container showcasing the data of the airports in the path of bonus 4
 * css created by chatgpt
 */
function ensureBonus4Nodes(requiredNodes: number): void {
  const container = ensureBonus4Container();
  const frag = document.createDocumentFragment();

  while (bonus4Results.n < requiredNodes) {
    if (bonus4Results.n > 0) {
      const arrow = document.createElement('div');
      arrow.className = 'mm-arrow';        
      arrow.textContent = '⬇';
      arrow.style.display = 'none';
      arrow.style.fontSize = '22px';
      arrow.style.userSelect = 'none';
      arrow.style.opacity = '0.75';
      arrow.style.margin = '0 6px';
      arrow.style.alignSelf = 'center';
      frag.appendChild(arrow);
      BONUS4_ARROWS.push_back(arrow);
    }
    const card = new AirportResult();
    card.buttonElement.remove();
    card.hide();
    frag.appendChild(card.resultContainer);
    bonus4Results.push_back(card);
  }
  container.appendChild(frag);
}

